-- Enable pgvector (run in Supabase SQL editor or via CLI)
create extension if not exists vector;

create table if not exists public.kb_chunks (
  id text primary key,
  content text not null,
  embedding vector(1536) not null,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index if not exists kb_chunks_embedding_idx
  on public.kb_chunks
  using hnsw (embedding vector_cosine_ops);

-- Match with optional metadata contains filter (e.g. {"language":"en"})
create or replace function public.match_kb_chunks(
  query_embedding vector(1536),
  match_count int,
  filter jsonb default '{}'::jsonb
)
returns table (
  id text,
  content text,
  metadata jsonb,
  similarity float
)
language sql
stable
as $$
  select
    c.id,
    c.content,
    c.metadata,
    (1 - (c.embedding <=> query_embedding))::float as similarity
  from public.kb_chunks c
  where
    filter = '{}'::jsonb
    or c.metadata @> filter
  order by c.embedding <=> query_embedding
  limit greatest(match_count, 1);
$$;

-- RLS: enable in production if you expose Supabase to the browser; API routes should use service role only.
