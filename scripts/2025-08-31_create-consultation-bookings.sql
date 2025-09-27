-- Ensure UUID function is available
create extension if not exists "pgcrypto";

-- Create table
create table if not exists public.consultation_bookings (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),

  -- Business Information
  business_name text not null,
  business_type text,
  industry text,
  business_stage text,

  -- Contact Information
  contact_name text not null,
  email text not null,
  phone text not null,

  -- Service Requirements
  services text[] not null default '{}',
  budget_range text,
  timeline text,

  -- Additional Details
  current_online_presence text default '',
  specific_requirements text default '',
  preferred_contact_method text default 'email',

  -- Status
  status text not null default 'pending',
  notes text default ''
);

-- Indexes
create index if not exists consultation_bookings_created_at_idx on public.consultation_bookings (created_at desc);
create index if not exists consultation_bookings_status_idx on public.consultation_bookings (status);

-- Enable Row Level Security
alter table public.consultation_bookings enable row level security;

-- Allow anonymous SELECT (so the public dashboard can read)
do $$
begin
  if not exists (
    select 1 from pg_policies
    where schemaname = 'public'
      and tablename = 'consultation_bookings'
      and policyname = 'Allow anon select'
  ) then
    create policy "Allow anon select"
      on public.consultation_bookings
      for select
      to anon
      using (true);
  end if;
end$$;

-- Allow anonymous UPDATE of status only (to support "Mark Complete" UI)
-- Note: consider tightening this later by moving updates to a server route with service role.
do $$
begin
  if not exists (
    select 1 from pg_policies
    where schemaname = 'public'
      and tablename = 'consultation_bookings'
      and policyname = 'Allow anon update status'
  ) then
    create policy "Allow anon update status"
      on public.consultation_bookings
      for update
      to anon
      using (true)
      with check (status in ('new','pending','completed','cancelled'));
  end if;
end$$;

grant select on public.consultation_bookings to anon;
grant update (status) on public.consultation_bookings to anon;
