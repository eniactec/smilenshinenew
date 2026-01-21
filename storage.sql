
-- Enable the storage extension if not already enabled
create extension if not exists "storage" schema "extensions";

-- Create the 'images' bucket
insert into storage.buckets (id, name, public)
values ('images', 'images', true)
on conflict (id) do nothing;

-- Security Policies

-- 1. Allow public read access to the 'images' bucket
create policy "Public Access"
  on storage.objects for select
  using ( bucket_id = 'images' );

-- 2. Allow authenticated users (staff) to upload images
create policy "Authenticated Insert"
  on storage.objects for insert
  with check ( bucket_id = 'images' and auth.role() = 'authenticated' );

-- 3. Allow authenticated users to update images
create policy "Authenticated Update"
  on storage.objects for update
  using ( bucket_id = 'images' and auth.role() = 'authenticated' );

-- 4. Allow authenticated users to delete images
create policy "Authenticated Delete"
  on storage.objects for delete
  using ( bucket_id = 'images' and auth.role() = 'authenticated' );
