import express from "express";
import fs from "node:fs/promises";
import path from "node:path";

const app = express();
const port = Number(process.env.PORT || 10000);
const root = process.cwd();
const knowledgeRoot = path.join(root, "knowledge");
const rateLimit = new Map<string, { count: number; resetAt: number }>();

app.use(express.json({ limit: "32kb" }));
app.use((_, response, next) => {
  response.setHeader("Access-Control-Allow-Origin", process.env.FRONTEND_ORIGIN || "*");
  response.setHeader("Access-Control-Allow-Headers", "Content-Type");
  response.setHeader("Access-Control-Allow-Methods", "POST, GET, OPTIONS");
  next();
});

function hasProviderConfig() {
  return Boolean(process.env.GROQ_API_KEY && process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY && process.env.CLOUDFLARE_ACCOUNT_ID && process.env.CLOUDFLARE_API_TOKEN);
}

function allowRequest(request: express.Request) {
  const key = request.ip || "anonymous";
  const now = Date.now();
  const current = rateLimit.get(key);
  if (!current || current.resetAt < now) {
    rateLimit.set(key, { count: 1, resetAt: now + 60_000 });
    return true;
  }
  current.count += 1;
  return current.count <= 20;
}

async function listKnowledgeFiles(directory: string): Promise<string[]> {
  try {
    const entries = await fs.readdir(directory, { withFileTypes: true });
    const files = await Promise.all(entries.map((entry) => entry.isDirectory() ? listKnowledgeFiles(path.join(directory, entry.name)) : entry.name.endsWith(".md") ? [path.join(directory, entry.name)] : []));
    return files.flat();
  } catch {
    return [];
  }
}

async function embed(text: string) {
  const response = await fetch(`https://api.cloudflare.com/client/v4/accounts/${process.env.CLOUDFLARE_ACCOUNT_ID}/ai/run/@cf/baai/bge-small-en-v1.5`, {
    method: "POST",
    headers: { Authorization: `Bearer ${process.env.CLOUDFLARE_API_TOKEN}`, "Content-Type": "application/json" },
    body: JSON.stringify({ text: [text] }),
  });
  if (!response.ok) throw new Error("Embedding provider request failed");
  const payload = await response.json() as { result?: { data?: number[][] } };
  return payload.result?.data?.[0];
}

async function retrieve(query: string) {
  const queryEmbedding = await embed(query);
  if (!queryEmbedding) throw new Error("Embedding provider returned no vector");
  const response = await fetch(`${process.env.SUPABASE_URL}/rest/v1/rpc/hybrid_search_knowledge`, {
    method: "POST",
    headers: { apikey: process.env.SUPABASE_SERVICE_ROLE_KEY!, Authorization: `Bearer ${process.env.SUPABASE_SERVICE_ROLE_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({ query_text: query, query_embedding: queryEmbedding, match_count: 6 }),
  });
  if (!response.ok) throw new Error("Knowledge retrieval failed");
  return await response.json() as Array<{ content: string; title?: string; source_url?: string }>;
}

function sendEvent(response: express.Response, payload: unknown) {
  response.write(`data: ${JSON.stringify(payload)}\n\n`);
}

app.get("/api/health", (_, response) => response.json({ ok: true, providersConfigured: hasProviderConfig() }));

app.post("/api/chat", async (request, response) => {
  if (!allowRequest(request)) return response.status(429).json({ error: "Too many requests. Please try again shortly." });
  const message = typeof request.body?.message === "string" ? request.body.message.trim() : "";
  if (!message || message.length > 2000) return response.status(400).json({ error: "Please provide a question under 2,000 characters." });
  if (!hasProviderConfig()) return response.status(503).json({ error: "The assistant is being configured. Please check back soon." });

  try {
    const context = await retrieve(message);
    if (context.length === 0) return response.status(404).json({ error: "I do not have approved information about that yet." });
    const history = Array.isArray(request.body?.history) ? request.body.history.slice(-8) : [];
    const system = `You are the public AI portfolio assistant for Aditya Majhi. Answer only from the approved context below and the recent conversation. Be professional, concise, and factual. Never invent details. If the context does not answer the question, say that you do not have verified information. You may share approved public contact links when asked. Clearly identify yourself as an AI assistant.\n\nAPPROVED CONTEXT:\n${context.map((item) => `[${item.title || "Portfolio source"}]\n${item.content}\n${item.source_url || ""}`).join("\n\n")}`;
    const groqResponse = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: { Authorization: `Bearer ${process.env.GROQ_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({ model: process.env.GROQ_MODEL || "openai/gpt-oss-20b", stream: true, temperature: 0.2, messages: [{ role: "system", content: system }, ...history, { role: "user", content: message }] }),
    });
    if (!groqResponse.ok || !groqResponse.body) throw new Error("Language model request failed");
    response.status(200).set({ "Content-Type": "text/event-stream", "Cache-Control": "no-cache", Connection: "keep-alive" });
    const reader = groqResponse.body.getReader();
    const decoder = new TextDecoder();
    let buffer = "";
    while (true) {
      const { value, done } = await reader.read();
      buffer += decoder.decode(value || new Uint8Array(), { stream: !done });
      const lines = buffer.split("\n");
      buffer = lines.pop() || "";
      for (const line of lines) {
        if (!line.startsWith("data: ") || line === "data: [DONE]") continue;
        const payload = JSON.parse(line.slice(6));
        const text = payload.choices?.[0]?.delta?.content;
        if (text) sendEvent(response, { type: "token", text });
      }
      if (done) break;
    }
    sendEvent(response, { type: "done" });
    response.end();
  } catch (error) {
    if (!response.headersSent) return response.status(502).json({ error: (error as Error).message || "The assistant could not complete that request." });
    sendEvent(response, { type: "error", message: "The assistant could not complete that request." });
    response.end();
  }
});

app.post("/api/transcribe", (_request, response) => response.status(501).json({ error: "Voice transcription will be enabled after the Render provider configuration is added." }));

app.listen(port, () => console.log(`Digital twin API listening on port ${port}`));
