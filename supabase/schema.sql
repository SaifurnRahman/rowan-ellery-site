-- Run once in Supabase > SQL Editor

create table if not exists public.inquiries (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  name text not null,
  organization text not null,
  email text not null,
  event_date date not null,
  location text not null,
  audience text,
  format text,
  budget text,
  message text
);

create table if not exists public.subscribers (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  email text not null unique
);

-- Only the server (service role key) writes; the public has no access.
alter table public.inquiries enable row level security;
alter table public.subscribers enable row level security;
