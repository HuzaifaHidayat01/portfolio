-- Run this whole file once in Supabase > SQL Editor.
-- STEP: replace YOUR_ADMIN_EMAIL below (2 places is not needed: use the function only) with your login email.
create or replace function public.is_admin() returns boolean language sql stable as $$
  select coalesce(auth.jwt() ->> 'email', '') = 'huzaifahidayat12@gmail.com' $$;

create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  title text not null, category text not null, description text default '',
  images text[] default '{}', pdfs text[] default '{}', software text[] default '{}',
  completed_on date, published boolean default false, created_at timestamptz default now());

alter table public.projects enable row level security;
create policy "public reads published" on public.projects for select using (published = true or public.is_admin());
create policy "admin inserts" on public.projects for insert with check (public.is_admin());
create policy "admin updates" on public.projects for update using (public.is_admin()) with check (public.is_admin());
create policy "admin deletes" on public.projects for delete using (public.is_admin());

insert into storage.buckets (id, name, public) values ('portfolio','portfolio',true) on conflict do nothing;
create policy "public reads files" on storage.objects for select using (bucket_id = 'portfolio');
create policy "admin uploads files" on storage.objects for insert with check (bucket_id = 'portfolio' and public.is_admin());
create policy "admin updates files" on storage.objects for update using (bucket_id = 'portfolio' and public.is_admin());
create policy "admin deletes files" on storage.objects for delete using (bucket_id = 'portfolio' and public.is_admin());
grant usage on schema public to anon, authenticated;
grant select on public.projects to anon;
grant select, insert, update, delete on public.projects to authenticated;