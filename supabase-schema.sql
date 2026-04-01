-- Run this in Supabase SQL Editor to create the leads table

create table if not exists leads (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  platform text not null default 'twitter',
  profile_url text not null default '',
  email text,
  notes text not null default '',
  status text not null default 'lead',
  relevance_score integer,
  pain_signal boolean not null default false,
  last_contacted_at timestamptz,
  follow_up_due_at timestamptz,
  created_at timestamptz not null default now()
);

-- Index for sorting by follow-up date
create index if not exists idx_leads_follow_up on leads (follow_up_due_at asc nulls last);

-- Index for filtering by status
create index if not exists idx_leads_status on leads (status);

-- Disable RLS for personal tool (no auth)
alter table leads enable row level security;
create policy "Allow all access" on leads for all using (true) with check (true);
