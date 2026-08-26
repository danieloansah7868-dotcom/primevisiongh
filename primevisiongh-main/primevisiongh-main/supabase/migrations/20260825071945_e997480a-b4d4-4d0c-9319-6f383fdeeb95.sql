drop policy if exists "Public read project images" on storage.objects;
create policy "Public read project images" on storage.objects for select to anon, authenticated using (bucket_id = 'project-images');

drop policy if exists "Admins insert project images" on storage.objects;
create policy "Admins insert project images" on storage.objects for insert to authenticated with check (bucket_id = 'project-images' and public.has_role(auth.uid(), 'admin'));

drop policy if exists "Admins update project images" on storage.objects;
create policy "Admins update project images" on storage.objects for update to authenticated using (bucket_id = 'project-images' and public.has_role(auth.uid(), 'admin'));

drop policy if exists "Admins delete project images" on storage.objects;
create policy "Admins delete project images" on storage.objects for delete to authenticated using (bucket_id = 'project-images' and public.has_role(auth.uid(), 'admin'));