-- ============================================================
-- SCHEMA: IMCARS
-- Correr en Supabase → SQL Editor → New Query
-- ============================================================

-- Vehículos
CREATE TABLE vehicles (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  brand TEXT NOT NULL,
  model TEXT NOT NULL,
  year INTEGER NOT NULL,
  km INTEGER NOT NULL DEFAULT 0,
  condition TEXT NOT NULL CHECK (condition IN ('nuevo', 'usado')),
  price NUMERIC(12, 2),
  currency TEXT DEFAULT 'ARS' CHECK (currency IN ('ARS', 'USD')),
  color TEXT,
  transmission TEXT CHECK (transmission IN ('manual', 'automatica')),
  fuel TEXT CHECK (fuel IN ('nafta', 'diesel', 'electrico', 'hibrido')),
  engine TEXT,
  doors INTEGER,
  description TEXT,
  technical_details TEXT,
  photos TEXT[] DEFAULT '{}',
  status TEXT DEFAULT 'disponible' CHECK (status IN ('disponible', 'reservado', 'vendido')),
  created_at TIMESTAMPTZ DEFAULT now()
);

-- RLS
ALTER TABLE vehicles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "public read vehicles" ON vehicles FOR SELECT USING (true);
CREATE POLICY "anon write vehicles" ON vehicles FOR ALL USING (true) WITH CHECK (true);

-- Storage bucket
INSERT INTO storage.buckets (id, name, public)
VALUES ('vehicle-photos', 'vehicle-photos', true)
ON CONFLICT (id) DO NOTHING;

CREATE POLICY "vehicle-photos: lectura pública"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'vehicle-photos');

CREATE POLICY "vehicle-photos: subida permitida"
  ON storage.objects FOR INSERT
  WITH CHECK (bucket_id = 'vehicle-photos');

CREATE POLICY "vehicle-photos: actualización permitida"
  ON storage.objects FOR UPDATE
  USING (bucket_id = 'vehicle-photos');

CREATE POLICY "vehicle-photos: borrado permitido"
  ON storage.objects FOR DELETE
  USING (bucket_id = 'vehicle-photos');
