-- Free visibility check: one row per check. Run this once in the Supabase SQL editor.
-- Row Level Security is on with no policies, so only the server (secret key) can read or write.

create table if not exists public.visibility_checks (
  id          uuid primary key,
  created_at  timestamptz not null default now(),
  lookup_key  text not null,            -- business|service|city|country, for reusing recent checks
  input       jsonb not null,           -- what the visitor typed
  results     jsonb not null,           -- one entry per platform
  summary     jsonb not null,
  demo        boolean not null default false,
  ip_hash     text,                     -- salted hash, never the raw IP
  email       text,                     -- set when they ask for the report
  consent     boolean,
  emailed_at  timestamptz
);

create index if not exists visibility_checks_lookup on public.visibility_checks (lookup_key, created_at desc);
create index if not exists visibility_checks_email on public.visibility_checks (email) where email is not null;

alter table public.visibility_checks enable row level security;
