
-- Add marketplace fields to projects
ALTER TABLE public.projects
  ADD COLUMN IF NOT EXISTS price_ghs numeric(12,2),
  ADD COLUMN IF NOT EXISTS is_for_sale boolean NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS preview_summary text,
  ADD COLUMN IF NOT EXISTS design_files jsonb NOT NULL DEFAULT '[]'::jsonb;

-- Public can already view is_public projects (existing policy). Marketplace items piggyback on that.

-- Purchases table: client submits payment reference, auto-unlocks access
CREATE TABLE IF NOT EXISTS public.purchases (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id uuid NOT NULL REFERENCES public.projects(id) ON DELETE CASCADE,
  buyer_user_id uuid NOT NULL,
  buyer_name text NOT NULL,
  buyer_email text NOT NULL,
  buyer_phone text,
  amount_ghs numeric(12,2) NOT NULL,
  payment_channel text NOT NULL,
  payment_reference text NOT NULL,
  payer_name text,
  notes text,
  status text NOT NULL DEFAULT 'unlocked',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

GRANT SELECT, INSERT, UPDATE, DELETE ON public.purchases TO authenticated;
GRANT ALL ON public.purchases TO service_role;

ALTER TABLE public.purchases ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Buyers view own purchases" ON public.purchases
  FOR SELECT TO authenticated USING (auth.uid() = buyer_user_id);

CREATE POLICY "Buyers create own purchases" ON public.purchases
  FOR INSERT TO authenticated WITH CHECK (auth.uid() = buyer_user_id);

CREATE POLICY "Admins manage purchases" ON public.purchases
  FOR ALL TO authenticated
  USING (public.has_role(auth.uid(), 'admin'))
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

CREATE TRIGGER purchases_updated_at BEFORE UPDATE ON public.purchases
  FOR EACH ROW EXECUTE FUNCTION public.tg_set_updated_at();
