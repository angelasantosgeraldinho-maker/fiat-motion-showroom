CREATE TABLE public.vehicles (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), slug text NOT NULL UNIQUE, model text NOT NULL, model_year integer NOT NULL, category text NOT NULL DEFAULT 'novo', version text, image_url text NOT NULL, source_url text NOT NULL, price_cents bigint, price_updated_at timestamptz, availability text NOT NULL DEFAULT 'Sob consulta', engine text, transmission text, fuel text, power text, torque text, consumption text, dimensions text, trunk text, color text, mileage integer, history text, standard_items text, sort_order integer NOT NULL DEFAULT 0, published boolean NOT NULL DEFAULT true, created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.vehicles TO anon, authenticated;
GRANT ALL ON public.vehicles TO service_role;
ALTER TABLE public.vehicles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public catalog" ON public.vehicles FOR SELECT TO anon, authenticated USING (published = true);
CREATE INDEX vehicles_catalog_idx ON public.vehicles (published, category, sort_order, id);
CREATE INDEX vehicles_model_idx ON public.vehicles (model);
CREATE INDEX vehicles_year_idx ON public.vehicles (model_year);
CREATE TABLE public.branches (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), city text NOT NULL, address text NOT NULL, phone text NOT NULL, phone_digits text NOT NULL
);
GRANT SELECT ON public.branches TO anon, authenticated;
GRANT ALL ON public.branches TO service_role;
ALTER TABLE public.branches ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public branches" ON public.branches FOR SELECT TO anon, authenticated USING (true);
INSERT INTO public.vehicles (slug,model,model_year,image_url,source_url,sort_order) VALUES
('fastback-2027','Fastback',2027,'/__l5e/assets-v1/278bd50d-97d2-46b5-b4c7-de8573513264/fancar-fastback.webp','https://fiat.fancar.com.br/novos/fastback-abarth-turbo-270-flex-at-2027',0),
('toro-2027','Toro',2027,'/__l5e/assets-v1/a2bd14db-5038-4aaa-97ed-1ab6cc5eebbe/fancar-toro.png','https://fiat.fancar.com.br/novos/toro-endurance-turbo-270-flex-at6--2027',1),
('cronos-2027','Cronos',2027,'/__l5e/assets-v1/dd365b7c-b2e8-46f2-95c8-992c31ce64a8/fancar-cronos.webp','https://cronos.fiat.com.br/',2),
('argo-x-2027','Argo X',2027,'/__l5e/assets-v1/353802d4-c192-4e9a-b50a-32faae67ba32/fancar-argo-x.webp','https://www.fiat.com.br/carros/argo-x.html',3);
INSERT INTO public.branches(city,address,phone,phone_digits) VALUES
('Cianorte','Av. Pará, 564 — Cianorte, PR','(44) 3631-2600','554436312600'),
('Goioerê','Av. Santos Dumont, 999 — Goioerê, PR','(44) 3521-7272','554435217272');