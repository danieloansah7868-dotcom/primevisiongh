
CREATE TABLE public.projects (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  tracking_id text NOT NULL UNIQUE,
  name text NOT NULL,
  client_name text,
  project_manager text,
  location text,
  category text NOT NULL DEFAULT 'Residential',
  status text NOT NULL DEFAULT 'In Progress',
  current_phase text,
  progress integer NOT NULL DEFAULT 0 CHECK (progress >= 0 AND progress <= 100),
  budget text,
  start_date date,
  estimated_completion date,
  description text,
  cover_image_url text,
  updates jsonb NOT NULL DEFAULT '[]'::jsonb,
  site_photos jsonb NOT NULL DEFAULT '[]'::jsonb,
  is_public boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.projects TO anon, authenticated;
GRANT ALL ON public.projects TO service_role;
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public projects are viewable by anyone"
  ON public.projects FOR SELECT
  USING (is_public = true);

CREATE TABLE public.quote_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL,
  company text,
  phone text NOT NULL,
  email text NOT NULL,
  project_type text NOT NULL,
  budget text,
  location text,
  description text NOT NULL,
  preferred_start_date date,
  status text NOT NULL DEFAULT 'new',
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT INSERT ON public.quote_requests TO anon, authenticated;
GRANT ALL ON public.quote_requests TO service_role;
ALTER TABLE public.quote_requests ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can submit a quote request"
  ON public.quote_requests FOR INSERT
  WITH CHECK (true);

CREATE TABLE public.contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL,
  email text NOT NULL,
  phone text,
  subject text,
  message text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT INSERT ON public.contact_messages TO anon, authenticated;
GRANT ALL ON public.contact_messages TO service_role;
ALTER TABLE public.contact_messages ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can submit a contact message"
  ON public.contact_messages FOR INSERT
  WITH CHECK (true);

-- Seed a couple of demo projects so visitors can try the tracking feature
INSERT INTO public.projects (tracking_id, name, client_name, project_manager, location, category, status, current_phase, progress, budget, start_date, estimated_completion, description, updates)
VALUES
('PV-2025-001', 'Manhean Heights Residential Complex', 'Private Client', 'Eng. Kofi Mensah', 'Ablekuma - Manhean, Accra', 'Residential', 'In Progress', 'Structure', 62, 'GH₵ 4,200,000', '2025-02-10', '2026-03-15', 'A premium 24-unit residential complex featuring contemporary architecture, smart-home wiring and sustainable cooling systems.',
 '[{"date":"2026-06-20","title":"Second floor slab cast","detail":"Concrete pour for the second floor completed successfully."},{"date":"2026-06-12","title":"Block work 70% complete","detail":"External walls progressing on schedule."},{"date":"2026-05-30","title":"Foundation inspection passed","detail":"District engineer approved foundation works."}]'::jsonb),
('PV-2025-014', 'Accra Central Office Tower', 'Apex Holdings Ltd.', 'Arc. Ama Owusu', 'Ridge, Accra', 'Commercial', 'In Progress', 'Finishes', 84, 'GH₵ 11,800,000', '2024-09-05', '2026-08-30', 'A LEED-aligned 9-storey commercial office tower with curtain-wall glazing and rooftop solar array.',
 '[{"date":"2026-06-25","title":"Curtain wall installation 90%","detail":"Glazing crew finishing the east facade."},{"date":"2026-06-10","title":"MEP rough-in complete","detail":"All floors handed over for finishes."}]'::jsonb);
