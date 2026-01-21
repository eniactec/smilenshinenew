
-- 1. Create the 'images' bucket (public)
insert into storage.buckets (id, name, public)
values ('images', 'images', true)
on conflict (id) do nothing;

-- NOTE: 'storage.objects' already has RLS enabled by default in Supabase.
-- We removed the ALTER TABLE command to prevent the "must be owner" permission error.

-- 2. Policy: Public Read Access (Vital for website visitors)
-- Allows anyone to view images
drop policy if exists "Public Access" on storage.objects;
create policy "Public Access"
  on storage.objects for select
  using ( bucket_id = 'images' );

-- 3. Policy: Authenticated Upload (Staff only)
-- Allows logged-in users to upload
drop policy if exists "Authenticated Insert" on storage.objects;
create policy "Authenticated Insert"
  on storage.objects for insert
  to authenticated
  with check ( bucket_id = 'images' );

-- 4. Policy: Authenticated Update (Staff only)
-- Allows logged-in users to replace images (upsert)
drop policy if exists "Authenticated Update" on storage.objects;
create policy "Authenticated Update"
  on storage.objects for update
  to authenticated
  using ( bucket_id = 'images' );

-- 5. Policy: Authenticated Delete (Staff only)
-- Allows logged-in users to delete
drop policy if exists "Authenticated Delete" on storage.objects;
create policy "Authenticated Delete"
  on storage.objects for delete
  to authenticated
  using ( bucket_id = 'images' );
