create table if not exists public.portfolio_content (
  id text primary key check (id = 'default'),
  content jsonb not null check (jsonb_typeof(content) = 'object'),
  updated_by uuid references auth.users(id),
  updated_at timestamptz not null default now()
);

create table if not exists public.portfolio_admins (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

alter table public.portfolio_content enable row level security;
alter table public.portfolio_admins enable row level security;

revoke all on public.portfolio_admins from anon, authenticated;
revoke all on public.portfolio_content from anon, authenticated;
grant select on public.portfolio_content to anon, authenticated;
grant insert, update on public.portfolio_content to authenticated;
grant select on public.portfolio_admins to authenticated;

drop policy if exists "Portfolio content is public" on public.portfolio_content;
create policy "Portfolio content is public"
  on public.portfolio_content
  for select
  to anon, authenticated
  using (true);

drop policy if exists "Approved admins can create portfolio content" on public.portfolio_content;
create policy "Approved admins can create portfolio content"
  on public.portfolio_content
  for insert
  to authenticated
  with check (
    exists (
      select 1
      from public.portfolio_admins
      where user_id = (select auth.uid())
    )
    and updated_by = (select auth.uid())
  );

drop policy if exists "Approved admins can update portfolio content" on public.portfolio_content;
create policy "Approved admins can update portfolio content"
  on public.portfolio_content
  for update
  to authenticated
  using (
    exists (
      select 1
      from public.portfolio_admins
      where user_id = (select auth.uid())
    )
  )
  with check (
    exists (
      select 1
      from public.portfolio_admins
      where user_id = (select auth.uid())
    )
    and updated_by = (select auth.uid())
  );

drop policy if exists "Admins can read their own access row" on public.portfolio_admins;
create policy "Admins can read their own access row"
  on public.portfolio_admins
  for select
  to authenticated
  using (user_id = (select auth.uid()));

insert into storage.buckets (
  id,
  name,
  public,
  file_size_limit,
  allowed_mime_types
)
values (
  'portfolio-assets',
  'portfolio-assets',
  true,
  10485760,
  array['image/jpeg', 'image/png', 'image/webp', 'image/avif', 'image/gif']
)
on conflict (id) do update
set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "Portfolio certificate images are public" on storage.objects;
create policy "Portfolio certificate images are public"
  on storage.objects
  for select
  to anon, authenticated
  using (bucket_id = 'portfolio-assets');

drop policy if exists "Approved admins can upload portfolio images" on storage.objects;
create policy "Approved admins can upload portfolio images"
  on storage.objects
  for insert
  to authenticated
  with check (
    bucket_id = 'portfolio-assets'
    and exists (
      select 1
      from public.portfolio_admins
      where user_id = (select auth.uid())
    )
  );

drop policy if exists "Approved admins can update portfolio images" on storage.objects;
create policy "Approved admins can update portfolio images"
  on storage.objects
  for update
  to authenticated
  using (
    bucket_id = 'portfolio-assets'
    and exists (
      select 1
      from public.portfolio_admins
      where user_id = (select auth.uid())
    )
  )
  with check (
    bucket_id = 'portfolio-assets'
    and exists (
      select 1
      from public.portfolio_admins
      where user_id = (select auth.uid())
    )
  );

drop policy if exists "Approved admins can delete portfolio images" on storage.objects;
create policy "Approved admins can delete portfolio images"
  on storage.objects
  for delete
  to authenticated
  using (
    bucket_id = 'portfolio-assets'
    and exists (
      select 1
      from public.portfolio_admins
      where user_id = (select auth.uid())
    )
  );
