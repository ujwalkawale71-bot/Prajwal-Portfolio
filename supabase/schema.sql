-- Run this SQL in your Supabase project's SQL Editor to create the contact_messages table
-- and configure Row Level Security (RLS) so visitors can submit inquiries safely.

create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(trim(name)) > 0 and char_length(name) <= 120),
  email text not null check (char_length(trim(email)) > 2 and char_length(email) <= 200),
  subject text not null check (char_length(trim(subject)) > 0 and char_length(subject) <= 200),
  message text not null check (char_length(trim(message)) > 0 and char_length(message) <= 5000),
  created_at timestamptz not null default now()
);

alter table public.contact_messages enable row level security;

-- Allow public website visitors (anon role) to insert new contact messages only
drop policy if exists "Allow public contact form submissions" on public.contact_messages;
create policy "Allow public contact form submissions"
  on public.contact_messages
  for insert
  to anon, authenticated
  with check (
    char_length(trim(name)) > 0
    and char_length(trim(email)) > 2
    and char_length(trim(subject)) > 0
    and char_length(trim(message)) > 0
  );

-- Keep submitted inquiries private (no public SELECT/UPDATE/DELETE policy for anon).
-- You can view all messages inside the Supabase Dashboard -> Table Editor -> contact_messages.
