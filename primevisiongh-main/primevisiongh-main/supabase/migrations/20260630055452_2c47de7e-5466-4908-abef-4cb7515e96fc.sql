ALTER TABLE public.purchases ADD COLUMN IF NOT EXISTS unlocked_at timestamptz;

CREATE OR REPLACE FUNCTION public.tg_set_unlocked_at()
RETURNS trigger LANGUAGE plpgsql SET search_path = public AS $$
BEGIN
  IF NEW.status = 'unlocked' AND NEW.unlocked_at IS NULL THEN
    NEW.unlocked_at = now();
  END IF;
  RETURN NEW;
END; $$;

DROP TRIGGER IF EXISTS set_unlocked_at ON public.purchases;
CREATE TRIGGER set_unlocked_at BEFORE INSERT OR UPDATE OF status ON public.purchases
FOR EACH ROW EXECUTE FUNCTION public.tg_set_unlocked_at();

UPDATE public.purchases SET unlocked_at = created_at WHERE status = 'unlocked' AND unlocked_at IS NULL;