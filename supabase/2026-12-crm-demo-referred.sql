-- Run once in Supabase > SQL Editor BEFORE deploying this change.
-- Adds the "demo" stage and a "referred_by" column (for referral / backup-sales commission).

alter table public.leads drop constraint if exists leads_status_check;
alter table public.leads add constraint leads_status_check
  check (status in ('new', 'audited', 'qualified', 'contacted', 'replied', 'demo', 'won', 'lost', 'skip'));

alter table public.leads add column if not exists referred_by text;
