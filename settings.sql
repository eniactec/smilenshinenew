
-- 1. Create site_settings table (for fresh installs)
CREATE TABLE IF NOT EXISTS site_settings (
  id bigint PRIMARY KEY DEFAULT 1,
  site_title text DEFAULT 'Smile ''n'' Shine',
  site_tagline text DEFAULT 'DENTAL CARE CENTRE',
  logo_url text,
  favicon_url text,
  logo_width integer DEFAULT 40,
  logo_height integer DEFAULT 40,
  show_site_identity boolean DEFAULT true,
  show_branding_assets boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  CONSTRAINT single_row CHECK (id = 1)
);

-- 1.5. EXPLICIT MIGRATION: Ensure columns exist if table was created previously
ALTER TABLE site_settings ADD COLUMN IF NOT EXISTS show_site_identity boolean DEFAULT true;
ALTER TABLE site_settings ADD COLUMN IF NOT EXISTS show_branding_assets boolean DEFAULT true;

-- 2. Insert default row if not exists
INSERT INTO site_settings (id, site_title, site_tagline, logo_width, logo_height, show_site_identity, show_branding_assets)
VALUES (1, 'Smile ''n'' Shine', 'DENTAL CARE CENTRE', 40, 40, true, true)
ON CONFLICT (id) DO NOTHING;

-- 3. Enable RLS
ALTER TABLE site_settings ENABLE ROW LEVEL SECURITY;

-- 4. Policies
-- Public read access
DROP POLICY IF EXISTS "Public Read Settings" ON site_settings;
CREATE POLICY "Public Read Settings"
  ON site_settings FOR SELECT
  USING (true);

-- Authenticated update access (Staff only)
DROP POLICY IF EXISTS "Staff Update Settings" ON site_settings;
CREATE POLICY "Staff Update Settings"
  ON site_settings FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Authenticated insert (though we restrict to 1 row, helpful for init)
DROP POLICY IF EXISTS "Staff Insert Settings" ON site_settings;
CREATE POLICY "Staff Insert Settings"
  ON site_settings FOR INSERT
  TO authenticated
  WITH CHECK (true);
