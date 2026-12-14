create extension if not exists vector with schema extensions;

create table if not exists public.knowledge_documents (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  source_file text not null,
  source_url text,
  category text not null,
  content_hash text not null,
  version integer not null default 1,
  active boolean not null default true,
  updated_at timestamptz not null default now()
);

create table if not exists public.knowledge_chunks (
  id uuid primary key default gen_random_uuid(),
  document_id uuid not null references public.knowledge_documents(id) on delete cascade,
  chunk_index integer not null,
  content text not null,
  title text not null,
  source_url text,
  category text not null,
  embedding extensions.vector(384) not null,
  search_tsv tsvector generated always as (to_tsvector('english', content)) stored,
  created_at timestamptz not null default now(),
  unique(document_id, chunk_index)
);

create index if not exists knowledge_chunks_embedding_idx on public.knowledge_chunks using ivfflat (embedding extensions.vector_cosine_ops) with (lists = 10);
create index if not exists knowledge_chunks_search_idx on public.knowledge_chunks using gin(search_tsv);

create or replace function public.hybrid_search_knowledge(
  query_text text,
  query_embedding extensions.vector(384),
  match_count integer default 6
)
returns table (content text, title text, source_url text, category text, score double precision)
language sql stable
as $$
  with semantic as (
    select id, row_number() over (order by embedding <=> query_embedding) as rank
    from public.knowledge_chunks
    where exists (select 1 from public.knowledge_documents d where d.id = document_id and d.active)
    order by embedding <=> query_embedding
    limit greatest(match_count * 4, 20)
  ), keyword as (
    select id, row_number() over (order by ts_rank_cd(search_tsv, websearch_to_tsquery('english', query_text)) desc) as rank
    from public.knowledge_chunks
    where search_tsv @@ websearch_to_tsquery('english', query_text)
    limit greatest(match_count * 4, 20)
  ), fused as (
    select coalesce(s.id, k.id) as id,
      coalesce(1.0 / (60 + s.rank), 0) + coalesce(1.0 / (60 + k.rank), 0) as score
    from semantic s full join keyword k on k.id = s.id
  )
  select c.content, c.title, c.source_url, c.category, f.score
  from fused f join public.knowledge_chunks c on c.id = f.id
  order by f.score desc
  limit match_count;
$$;
