-- Run this in Supabase SQL Editor to create all tables

-- ============================================================
-- LEADS TABLE
-- ============================================================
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
  created_at timestamptz not null default now(),

  constraint check_valid_platform check (platform in ('twitter', 'linkedin', 'email')),
  constraint check_valid_status check (status in ('lead', 'contacted', 'replied', 'call_booked', 'founding_member', 'closed'))
);

-- Indexes for leads
create index if not exists idx_leads_follow_up on leads (follow_up_due_at asc nulls last);
create index if not exists idx_leads_status on leads (status);
create index if not exists idx_leads_created_at on leads (created_at desc);

-- Disable RLS for personal tool (no auth)
alter table leads enable row level security;
create policy "Allow all access" on leads for all using (true) with check (true);

-- ============================================================
-- OUTREACH MESSAGES TABLE
-- ============================================================
create table if not exists outreach_messages (
  id uuid primary key default gen_random_uuid(),
  lead_id uuid not null references leads(id) on delete cascade,
  message_type text not null,
  draft_text text not null,
  sent_text text,
  sent_at timestamptz,
  platform text not null,
  created_at timestamptz not null default now()
);

-- Indexes for outreach_messages
create index if not exists idx_outreach_messages_lead_id on outreach_messages (lead_id);
create index if not exists idx_outreach_messages_created_at on outreach_messages (created_at desc);

-- RLS for outreach_messages
alter table outreach_messages enable row level security;
create policy "Allow all access" on outreach_messages for all using (true) with check (true);

-- ============================================================
-- CONTENT DRAFTS TABLE
-- ============================================================
create table if not exists content_drafts (
  id uuid primary key default gen_random_uuid(),
  topic text not null,
  platform text not null,
  draft_text text not null,
  published_at timestamptz,
  created_at timestamptz not null default now()
);

-- Indexes for content_drafts
create index if not exists idx_content_drafts_created_at on content_drafts (created_at desc);

-- RLS for content_drafts
alter table content_drafts enable row level security;
create policy "Allow all access" on content_drafts for all using (true) with check (true);
