-- Starter table for the static portfolio guestbook.
-- RLS stays on; anonymous visitors can read and leave a short note.

create table public.guestbook_entries (
  id bigint generated always as identity primary key,
  name text not null,
  message text not null,
  created_at timestamptz not null default now(),
  constraint guestbook_entries_name_len
    check (char_length(trim(name)) between 1 and 80),
  constraint guestbook_entries_message_len
    check (char_length(trim(message)) between 1 and 500)
);

comment on table public.guestbook_entries is
  'Public notes left on the likaraynah portfolio site.';

alter table public.guestbook_entries enable row level security;

revoke all on table public.guestbook_entries from anon, authenticated;
grant select, insert on table public.guestbook_entries to anon, authenticated;
grant select, insert, update, delete on table public.guestbook_entries to service_role;
grant usage, select on sequence public.guestbook_entries_id_seq to anon, authenticated, service_role;

create policy "Anyone can read guestbook entries"
  on public.guestbook_entries
  for select
  to anon, authenticated
  using (true);

create policy "Anyone can leave a guestbook entry"
  on public.guestbook_entries
  for insert
  to anon, authenticated
  with check (
    char_length(trim(name)) between 1 and 80
    and char_length(trim(message)) between 1 and 500
  );
