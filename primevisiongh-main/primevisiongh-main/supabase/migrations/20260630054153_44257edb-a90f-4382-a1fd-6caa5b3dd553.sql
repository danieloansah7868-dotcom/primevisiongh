
-- Storage policies for design-files bucket
-- Admins manage all
CREATE POLICY "Admins manage design files" ON storage.objects
  FOR ALL TO authenticated
  USING (bucket_id = 'design-files' AND public.has_role(auth.uid(), 'admin'))
  WITH CHECK (bucket_id = 'design-files' AND public.has_role(auth.uid(), 'admin'));

-- Buyers can read files for projects they have purchased
CREATE POLICY "Buyers read purchased design files" ON storage.objects
  FOR SELECT TO authenticated
  USING (
    bucket_id = 'design-files'
    AND EXISTS (
      SELECT 1 FROM public.purchases p
      WHERE p.buyer_user_id = auth.uid()
        AND p.status = 'unlocked'
        AND (storage.foldername(name))[1] = p.project_id::text
    )
  );
