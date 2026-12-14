import { FormEvent, useEffect, useRef, useState } from "react";
import { Bot, Mic, Send, Sparkles, X } from "lucide-react";

type Message = {
  id: string;
  role: "user" | "assistant";
  content: string;
};

const initialMessage: Message = {
  id: "welcome",
  role: "assistant",
  content:
    "Hi, I’m Aditya’s AI portfolio assistant. Ask me about his projects, experience, skills, education, resume, or contact links.",
};

const apiBase = (import.meta.env.VITE_DIGITAL_TWIN_API_URL || "").replace(/\/$/, "");

export function DigitalTwinChat() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([initialMessage]);
  const [isLoading, setIsLoading] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const abortRef = useRef<AbortController | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);

  useEffect(() => () => abortRef.current?.abort(), []);

  async function sendMessage(event?: FormEvent) {
    event?.preventDefault();
    const question = input.trim();
    if (!question || isLoading) return;

    const userMessage: Message = { id: crypto.randomUUID(), role: "user", content: question };
    const assistantId = crypto.randomUUID();
    setMessages((current) => [...current, userMessage, { id: assistantId, role: "assistant", content: "" }]);
    setInput("");
    setIsLoading(true);
    abortRef.current = new AbortController();

    try {
      const response = await fetch(`${apiBase}/api/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: question,
          history: messages.slice(-8).map(({ role, content }) => ({ role, content })),
        }),
        signal: abortRef.current.signal,
      });

      if (!response.ok || !response.body) {
        const payload = await response.json().catch(() => null);
        throw new Error(payload?.error || "The assistant is not available yet.");
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";

      while (true) {
        const { value, done } = await reader.read();
        buffer += decoder.decode(value || new Uint8Array(), { stream: !done });
        const events = buffer.split("\n\n");
        buffer = events.pop() || "";

        for (const eventText of events) {
          const dataLine = eventText.split("\n").find((line) => line.startsWith("data: "));
          if (!dataLine) continue;
          const payload = JSON.parse(dataLine.slice(6));
          if (payload.type === "token") {
            setMessages((current) =>
              current.map((message) =>
                message.id === assistantId ? { ...message, content: message.content + payload.text } : message,
              ),
            );
          }
          if (payload.type === "error") throw new Error(payload.message);
        }

        if (done) break;
      }
    } catch (error) {
      if ((error as Error).name === "AbortError") return;
      setMessages((current) =>
        current.map((message) =>
          message.id === assistantId
            ? { ...message, content: (error as Error).message || "Something went wrong. Please try again." }
            : message,
        ),
      );
    } finally {
      setIsLoading(false);
    }
  }

  async function toggleRecording() {
    if (isRecording && mediaRecorderRef.current) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      return;
    }

    if (!navigator.mediaDevices?.getUserMedia) {
      setMessages((current) => [...current, { id: crypto.randomUUID(), role: "assistant", content: "Voice input is not supported in this browser. You can type your question instead." }]);
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      audioChunksRef.current = [];
      recorder.ondataavailable = (event) => audioChunksRef.current.push(event.data);
      recorder.onstop = async () => {
        stream.getTracks().forEach((track) => track.stop());
        const audio = new Blob(audioChunksRef.current, { type: recorder.mimeType || "audio/webm" });
        const formData = new FormData();
        formData.append("audio", audio, "question.webm");
        try {
          const response = await fetch(`${apiBase}/api/transcribe`, { method: "POST", body: formData });
          const payload = await response.json();
          if (!response.ok) throw new Error(payload.error || "Voice transcription is not available yet.");
          setInput((current) => `${current}${current ? " " : ""}${payload.text}`);
        } catch (error) {
          setMessages((current) => [...current, { id: crypto.randomUUID(), role: "assistant", content: (error as Error).message }]);
        }
      };
      mediaRecorderRef.current = recorder;
      recorder.start();
      setIsRecording(true);
    } catch {
      setMessages((current) => [...current, { id: crypto.randomUUID(), role: "assistant", content: "Microphone access was not granted. You can type your question instead." }]);
    }
  }

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3 sm:bottom-7 sm:right-7">
      {open && (
        <section className="glass-card flex h-[min(620px,calc(100vh-7rem))] w-[min(390px,calc(100vw-2rem))] flex-col overflow-hidden rounded-2xl border-white/10 bg-[#0c0c0d]/95 shadow-2xl shadow-black/40" aria-label="AI portfolio assistant">
          <header className="flex items-center justify-between border-b border-white/10 px-4 py-3">
            <div className="flex items-center gap-3">
              <span className="grid size-9 place-items-center rounded-full bg-[#C9A96E] text-black"><Bot size={18} /></span>
              <div><p className="text-sm font-semibold text-white">AI Portfolio Assistant</p><p className="text-[11px] text-white/45">Grounded in approved public information</p></div>
            </div>
            <button onClick={() => setOpen(false)} className="rounded-full p-2 text-white/50 transition hover:bg-white/10 hover:text-white" aria-label="Close assistant"><X size={18} /></button>
          </header>
          <div className="flex-1 space-y-3 overflow-y-auto p-4">
            {messages.map((message) => (
              <div key={message.id} className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}>
                <div className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${message.role === "user" ? "bg-[#C9A96E] text-black" : "border border-white/10 bg-white/[0.045] text-white/80"}`}>
                  {message.content || (isLoading ? "…" : "")}
                </div>
              </div>
            ))}
          </div>
          <form onSubmit={sendMessage} className="border-t border-white/10 p-3">
            <div className="flex items-end gap-2 rounded-xl border border-white/10 bg-white/[0.04] p-2 focus-within:border-[#C9A96E]/60">
              <textarea value={input} onChange={(event) => setInput(event.target.value)} onKeyDown={(event) => { if (event.key === "Enter" && !event.shiftKey) { event.preventDefault(); void sendMessage(); } }} rows={1} placeholder="Ask about projects or experience…" className="max-h-24 min-h-9 flex-1 resize-none bg-transparent px-2 py-2 text-sm text-white outline-none placeholder:text-white/35" aria-label="Ask the AI assistant" />
              <button type="button" onClick={() => void toggleRecording()} className={`rounded-lg p-2 transition ${isRecording ? "bg-red-500 text-white" : "text-white/55 hover:bg-white/10 hover:text-[#C9A96E]"}`} aria-label={isRecording ? "Stop recording" : "Use voice input"}><Mic size={17} /></button>
              <button type="submit" disabled={!input.trim() || isLoading} className="rounded-lg bg-[#C9A96E] p-2 text-black transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40" aria-label="Send message"><Send size={17} /></button>
            </div>
            <p className="mt-2 flex items-center gap-1 text-[10px] text-white/30"><Sparkles size={11} /> AI-generated responses may be incomplete.</p>
          </form>
        </section>
      )}
      <button onClick={() => setOpen((current) => !current)} className="group flex items-center gap-2 rounded-full border border-[#C9A96E]/50 bg-[#C9A96E] px-4 py-3 text-sm font-semibold text-black shadow-lg shadow-[#C9A96E]/15 transition hover:-translate-y-0.5 hover:brightness-110" aria-expanded={open} aria-label={open ? "Close AI assistant" : "Open AI assistant"}>
        {open ? <X size={18} /> : <Sparkles size={18} />}
        <span>{open ? "Close" : "Ask my AI"}</span>
      </button>
    </div>
  );
}
