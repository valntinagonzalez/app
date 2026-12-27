-- The Porch 21 admin panel: run this entire script in Supabase SQL Editor.
create extension if not exists pgcrypto;

create table if not exists public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);
create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  category_key text not null,
  category_title text not null,
  name text not null,
  price text not null default '',
  doordash_price text not null default '',
  image_url text,
  active boolean not null default true,
  sort_order integer not null default 0,
  updated_at timestamptz not null default now()
);
create table if not exists public.business_settings (
  id integer primary key default 1 check (id = 1),
  hours text not null default 'Wednesday – Saturday: 12 – 9 PM\nSunday: 12 – 7 PM\nMonday – Tuesday: Closed',
  updated_at timestamptz not null default now()
);
insert into public.business_settings (id) values (1) on conflict (id) do nothing;

create or replace function public.is_porch_admin()
returns boolean language sql stable security definer set search_path = public
as $$ select exists (select 1 from public.admin_users where user_id = auth.uid()); $$;
revoke all on function public.is_porch_admin() from public;
grant execute on function public.is_porch_admin() to authenticated;

alter table public.admin_users enable row level security;
alter table public.products enable row level security;
alter table public.business_settings enable row level security;
drop policy if exists "Admins can read admin list" on public.admin_users;
create policy "Admins can read admin list" on public.admin_users for select to authenticated using (public.is_porch_admin());
drop policy if exists "Public can read active products" on public.products;
create policy "Public can read active products" on public.products for select to anon, authenticated using (active = true or public.is_porch_admin());
drop policy if exists "Admins manage products" on public.products;
create policy "Admins manage products" on public.products for all to authenticated using (public.is_porch_admin()) with check (public.is_porch_admin());
drop policy if exists "Public reads business hours" on public.business_settings;
create policy "Public reads business hours" on public.business_settings for select to anon, authenticated using (true);
drop policy if exists "Admins update business hours" on public.business_settings;
create policy "Admins update business hours" on public.business_settings for update to authenticated using (public.is_porch_admin()) with check (public.is_porch_admin());

grant select on public.products, public.business_settings to anon, authenticated;
grant insert, update, delete on public.products to authenticated;
grant update on public.business_settings to authenticated;
grant select on public.admin_users to authenticated;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('product-photos', 'product-photos', true, 5242880, array['image/jpeg','image/png','image/webp'])
on conflict (id) do update set public = true;
drop policy if exists "Public can view product photos" on storage.objects;
create policy "Public can view product photos" on storage.objects for select using (bucket_id = 'product-photos');
drop policy if exists "Admins upload product photos" on storage.objects;
create policy "Admins upload product photos" on storage.objects for insert to authenticated with check (bucket_id = 'product-photos' and public.is_porch_admin());
drop policy if exists "Admins update product photos" on storage.objects;
create policy "Admins update product photos" on storage.objects for update to authenticated using (bucket_id = 'product-photos' and public.is_porch_admin()) with check (bucket_id = 'product-photos' and public.is_porch_admin());
drop policy if exists "Admins delete product photos" on storage.objects;
create policy "Admins delete product photos" on storage.objects for delete to authenticated using (bucket_id = 'product-photos' and public.is_porch_admin());

-- After creating the owner's user in Supabase Authentication > Users,
-- copy that user's UUID and run this once:
-- insert into public.admin_users (user_id) values ('PASTE-OWNER-USER-UUID-HERE');
