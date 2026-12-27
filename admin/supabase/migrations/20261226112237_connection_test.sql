-- Connection test: one public-readable row. Drop it once the app reads it.
create table if not exists public.todos (
  id bigint generated always as identity primary key,
  title text not null
);
alter table public.todos enable row level security;
create policy "Anyone can read todos" on public.todos for select to anon, authenticated using (true);
grant select on public.todos to anon, authenticated;
insert into public.todos (title) values ('Supabase is connected to Ignivance Admin');
