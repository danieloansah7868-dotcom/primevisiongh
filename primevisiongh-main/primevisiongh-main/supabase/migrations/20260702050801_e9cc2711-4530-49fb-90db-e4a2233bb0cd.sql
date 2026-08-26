
CREATE TABLE public.material_prices (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  category TEXT NOT NULL,
  name TEXT NOT NULL,
  brand TEXT,
  unit TEXT NOT NULL,
  price_ghs NUMERIC(12,2) NOT NULL,
  previous_price_ghs NUMERIC(12,2),
  availability TEXT NOT NULL DEFAULT 'in_stock',
  typical_uses TEXT,
  notes TEXT,
  sort_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

GRANT SELECT ON public.material_prices TO anon, authenticated;
GRANT ALL ON public.material_prices TO service_role;
GRANT INSERT, UPDATE, DELETE ON public.material_prices TO authenticated;

ALTER TABLE public.material_prices ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view material prices"
  ON public.material_prices FOR SELECT
  USING (true);

CREATE POLICY "Admins manage material prices"
  ON public.material_prices FOR ALL
  TO authenticated
  USING (public.has_role(auth.uid(), 'admin'))
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

CREATE TRIGGER trg_material_prices_updated_at
  BEFORE UPDATE ON public.material_prices
  FOR EACH ROW EXECUTE FUNCTION public.tg_set_updated_at();

-- Seed
INSERT INTO public.material_prices (category, name, brand, unit, price_ghs, previous_price_ghs, typical_uses, sort_order) VALUES
('Cement','Portland Cement','Ghacem','50kg bag',115,112,'Concrete, mortar, plaster',10),
('Cement','Portland Cement','Diamond','50kg bag',112,110,'Concrete, mortar, plaster',11),
('Cement','Portland Cement','Dangote','50kg bag',110,108,'Concrete, mortar, plaster',12),
('Cement','Portland Cement','Supacem','50kg bag',108,108,'Concrete, mortar, plaster',13),
('Steel','Reinforcement Iron Rod 12mm',NULL,'12m length',195,180,'Column & beam reinforcement',20),
('Steel','Reinforcement Iron Rod 16mm',NULL,'12m length',340,320,'Heavy-duty reinforcement',21),
('Steel','Reinforcement Iron Rod 10mm',NULL,'12m length',140,132,'Slabs, links',22),
('Steel','Reinforcement Iron Rod 8mm',NULL,'12m length',90,85,'Links, stirrups',23),
('Steel','Binding Wire',NULL,'kg',22,20,'Tying reinforcement bars',24),
('Aggregate','Quarry Stones (¾")',NULL,'Tipper truck (7 tonnes)',2800,2700,'Concrete works',30),
('Aggregate','Chippings',NULL,'Tipper truck',2600,2500,'Fine concrete, driveways',31),
('Aggregate','River Sand',NULL,'Tipper truck',1400,1350,'Plastering, concrete',32),
('Aggregate','Filling Sand',NULL,'Tipper truck',900,900,'Backfilling',33),
('Aggregate','Ready-mix Concrete C25',NULL,'m³',1600,1550,'Slabs, columns',34),
('Blocks','5" Sandcrete Block',NULL,'piece',6.5,6.0,'Non-load walls',40),
('Blocks','6" Sandcrete Block',NULL,'piece',7.5,7.0,'Standard walls',41),
('Blocks','8" Sandcrete Block',NULL,'piece',9.0,8.5,'External / load-bearing',42),
('Roofing','Aluzinc Roofing Sheet 0.4mm',NULL,'m²',95,90,'Roof covering',50),
('Roofing','Long-span Coloured Roofing Sheet',NULL,'m²',140,135,'Premium roofing',51),
('Roofing','Roofing Nails (galvanized)',NULL,'kg',28,26,'Fixing roofing sheets',52),
('Roofing','Ridge Cap',NULL,'3m length',95,90,'Roof ridge',53),
('Timber','Wawa 2x4',NULL,'12ft piece',75,70,'Roof framing',60),
('Timber','Wawa 2x6',NULL,'12ft piece',110,100,'Purlins, joists',61),
('Timber','Plywood 18mm',NULL,'8x4 sheet',480,460,'Furniture, formwork',62),
('Timber','Marine Plywood 18mm',NULL,'8x4 sheet',780,760,'Wet-area cabinets',63),
('Ceiling','PVC Ceiling Board',NULL,'m²',85,80,'Interior ceilings',70),
('Ceiling','POP Ceiling',NULL,'m²',180,170,'Premium ceilings',71),
('Finishes','Ceramic Floor Tile 60x60',NULL,'m²',95,90,'Floor finish',80),
('Finishes','Porcelain Tile 60x60',NULL,'m²',160,155,'Premium floor',81),
('Finishes','Wall Tile 30x60',NULL,'m²',85,80,'Wet-area walls',82),
('Finishes','Emulsion Paint (interior)',NULL,'4L (gallon)',260,250,'Interior wall finish',83),
('Finishes','Weather-guard Paint',NULL,'4L (gallon)',380,360,'Exterior walls',84),
('Electrical','Single-core Cable 2.5mm²',NULL,'100m roll',780,750,'Sockets, lighting',90),
('Electrical','Single-core Cable 4mm²',NULL,'100m roll',1200,1150,'Power circuits',91),
('Electrical','Consumer Unit 8-way',NULL,'piece',480,460,'Distribution board',92),
('Plumbing','PVC Pipe 4"',NULL,'6m length',180,170,'Waste / soil',100),
('Plumbing','PVC Pipe 2"',NULL,'6m length',75,70,'Waste',101),
('Plumbing','PPR Pipe ½"',NULL,'4m length',55,50,'Cold water supply',102),
('Plumbing','Poly Water Tank 1000L',NULL,'piece',1600,1550,'Water storage',103),
('Plumbing','Poly Water Tank 2000L',NULL,'piece',2800,2700,'Water storage',104),
('Openings','Flush Wooden Door',NULL,'piece',950,900,'Interior doors',110),
('Openings','Steel Security Door',NULL,'piece',3200,3100,'Main entrance',111),
('Openings','Aluminium Sliding Window',NULL,'m²',720,700,'Windows',112),
('Openings','Burglar Proof (mild steel)',NULL,'m²',280,270,'Window security',113),
('Fasteners','Common Nails',NULL,'kg',22,20,'General carpentry',120);
