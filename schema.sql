
-- 1. Add new columns for profile page and visibility
ALTER TABLE dentists 
ADD COLUMN IF NOT EXISTS bio text,
ADD COLUMN IF NOT EXISTS image_url text,
ADD COLUMN IF NOT EXISTS credentials text[],
ADD COLUMN IF NOT EXISTS is_visible boolean DEFAULT true;

-- 2. CRITICAL FIX: Merge Duplicate Dentists with Slot Collision Handling
DO $$
DECLARE
    r RECORD;
    duplicate_record RECORD;
    primary_id UUID;
    collision RECORD;
BEGIN
    -- Loop through emails that have duplicates
    FOR r IN 
        SELECT email 
        FROM dentists 
        WHERE email IS NOT NULL
        GROUP BY email 
        HAVING count(*) > 1
    LOOP
        -- Pick the survivor ID (e.g., the earliest created record)
        SELECT id INTO primary_id 
        FROM dentists 
        WHERE email = r.email 
        ORDER BY created_at ASC 
        LIMIT 1;

        -- Loop through the duplicates (losers) to reassign and delete
        FOR duplicate_record IN 
            SELECT id 
            FROM dentists 
            WHERE email = r.email AND id != primary_id
        LOOP
            -- 1. Reassign appointments to the survivor (Dentist Link)
            UPDATE appointments 
            SET dentist_id = primary_id 
            WHERE dentist_id = duplicate_record.id;

            -- 2. Handle Slot Collisions
            FOR collision IN 
                SELECT s_dup.id AS dup_id, s_prim.id AS prim_id
                FROM availability_slots s_dup
                JOIN availability_slots s_prim ON s_dup.slot_date = s_prim.slot_date 
                                              AND s_dup.start_time = s_prim.start_time
                WHERE s_dup.dentist_id = duplicate_record.id 
                  AND s_prim.dentist_id = primary_id
            LOOP
                -- Try to reassign appointments linked to the duplicate slot to the primary slot.
                BEGIN
                    UPDATE appointments 
                    SET availability_slot_id = collision.prim_id 
                    WHERE availability_slot_id = collision.dup_id;
                EXCEPTION WHEN OTHERS THEN
                    NULL; 
                END;

                -- Delete the colliding duplicate slot
                DELETE FROM availability_slots WHERE id = collision.dup_id;
            END LOOP;

            -- 3. Reassign remaining availability_slots
            UPDATE availability_slots 
            SET dentist_id = primary_id 
            WHERE dentist_id = duplicate_record.id;

            -- 4. Delete the duplicate dentist record
            DELETE FROM dentists WHERE id = duplicate_record.id;
        END LOOP;
    END LOOP;
END $$;

-- 3. Add Unique Constraint to email
DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_class c
        JOIN pg_namespace n ON n.oid = c.relnamespace
        JOIN pg_index i ON i.indrelid = c.oid
        JOIN pg_attribute a ON a.attrelid = c.oid AND a.attnum = ANY(i.indkey)
        WHERE c.relname = 'dentists'
        AND n.nspname = 'public'
        AND a.attname = 'email'
        AND i.indisunique = true
    ) THEN
        ALTER TABLE dentists ADD CONSTRAINT dentists_email_key UNIQUE (email);
    END IF;
END $$;

-- 4. Insert or Update Team Data
INSERT INTO dentists (name, specialization, email, employment_type, bio, image_url, credentials, is_visible) VALUES
(
  'Dr. Rajat Sethi', 
  'Principal Dentist & Implantologist', 
  'rajat@mysmilenshine.com', 
  'regular',
  'Founder of Smile ''n'' Shine. Specialist in oral implantology, general dentistry, and aesthetic dentistry. Fellow of the prestigious Academy of General Education.',
  'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=400&h=400',
  ARRAY['B.D.S.', 'FAGE', 'PGC (Implantology)'],
  true
),
(
  'Dr. Isha Rastogi', 
  'Consultant Dental Surgeon', 
  'isha@mysmilenshine.com', 
  'regular',
  'Specialist in cosmetic dentistry, dedicated to creating beautiful smiles and maintaining high standards of dental care.',
  'https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=80&w=400&h=400',
  ARRAY['B.D.S.'],
  true
),
(
  'Dr. Shalini Grover', 
  'Specialist Periodontist', 
  'shalini@mysmilenshine.com', 
  'visiting',
  'Specializes in prevention of gum disease, bone regenerative materials, treatment of bleeding gums, and cosmetic gum improvement.',
  'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=400&h=400',
  ARRAY['M.D.S.'],
  true
),
(
  'Dr. Varun Grover', 
  'Orthodontist', 
  'varun@mysmilenshine.com', 
  'visiting',
  'Expert in self-ligation braces, lingual braces, and clear aligners. Has delivered world-class treatment across 25 clinics in Delhi NCR.',
  'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=400&h=400',
  ARRAY['M.D.S.'],
  true
),
(
  'Dr. Supreet Sawhney', 
  'Oral Surgeon & Implantologist', 
  'supreet@mysmilenshine.com', 
  'visiting',
  'Specializes in managing complex dental implant cases, especially immediate loading implants and oral surgeries.',
  'https://images.unsplash.com/photo-1527613426441-4da17471b66d?auto=format&fit=crop&q=80&w=400&h=400',
  ARRAY['M.D.S.'],
  true
),
(
  'Dr. Monika Tandan', 
  'Visiting Consultant Endodontist', 
  'monika@mysmilenshine.com', 
  'visiting',
  'Specializes in root canal treatments including single sitting RCTs, post cores, and advanced endodontic surgeries.',
  'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=400&h=400',
  ARRAY['M.D.S.'],
  true
),
(
  'Dr. Piyush Tandon', 
  'Consultant Prosthodontist', 
  'piyush@mysmilenshine.com', 
  'visiting',
  'In charge of complete and removable partial dentures. Associated with leading colleges and clinics in N.C.R.',
  'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400&h=400',
  ARRAY['M.D.S.'],
  true
),
(
  'Dr. Payal Narula', 
  'Visiting Pedodontist', 
  'payal@mysmilenshine.com', 
  'visiting',
  'Specializes in child dentistry, space loss management, and root canal treatment in children.',
  'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=400&h=400',
  ARRAY['M.D.S.'],
  true
)
ON CONFLICT (email) DO UPDATE 
SET 
  bio = EXCLUDED.bio,
  image_url = EXCLUDED.image_url,
  credentials = EXCLUDED.credentials,
  name = EXCLUDED.name,
  specialization = EXCLUDED.specialization,
  is_visible = EXCLUDED.is_visible;

-- 5. Create Service Content Table for dynamic images
CREATE TABLE IF NOT EXISTS service_content (
  id bigint GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY,
  page_slug text NOT NULL,
  section_key text NOT NULL,
  image_url text NOT NULL,
  label text,
  updated_at timestamptz DEFAULT now(),
  UNIQUE(page_slug, section_key)
);

-- Enable RLS
ALTER TABLE service_content ENABLE ROW LEVEL SECURITY;

-- Policies
DROP POLICY IF EXISTS "Public Read Content" ON service_content;
CREATE POLICY "Public Read Content" ON service_content FOR SELECT USING (true);

DROP POLICY IF EXISTS "Admin Update Content" ON service_content;
CREATE POLICY "Admin Update Content" ON service_content FOR UPDATE TO authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Admin Insert Content" ON service_content;
CREATE POLICY "Admin Insert Content" ON service_content FOR INSERT TO authenticated WITH CHECK (true);

-- Seed Data (Mapping existing hardcoded images)
INSERT INTO service_content (page_slug, section_key, image_url, label) VALUES
('dental-implants', 'intro_image', 'https://images.unsplash.com/photo-1593022356769-11f762e25ed9?auto=format&fit=crop&q=80&w=1000', 'Introduction Image'),
('child-dentistry', 'intro_image', 'https://ojxtsjmowvocewzwglbl.supabase.co/storage/v1/object/public/images/site-assets/img1.jpeg', 'Happy Child Image'),
('teeth-scaling', 'intro_image', 'https://images.unsplash.com/photo-1626736985932-c0df2ae07a2e?auto=format&fit=crop&q=80&w=1000', 'Scaling Procedure'),
('orthodontics', 'intro_image', 'https://ojxtsjmowvocewzwglbl.supabase.co/storage/v1/object/public/images/ortho/8.jpeg', 'Braces Introduction'),
('oral-surgery', 'intro_image', 'https://images.unsplash.com/photo-1660732205543-dfef1a8761f7?auto=format&fit=crop&q=80&w=1000', 'Surgeon Image'),
('root-canal', 'intro_image', 'https://cdn.prod.website-files.com/643984990d1ed0c4f16227e4/674d34a2825ea3c7749474fd_istockphoto-1094536004-612x612.jpg', 'Filling/RCT Image'),
('crowns-bridges', 'crown_image', 'https://ojxtsjmowvocewzwglbl.supabase.co/storage/v1/object/public/images/clinic/3.jpeg', 'Crown Image'),
('crowns-bridges', 'bridge_image', 'https://ojxtsjmowvocewzwglbl.supabase.co/storage/v1/object/public/images/site-assets/dental%20bridges.jpeg', 'Bridge Image'),
('teeth-whitening', 'intro_image', 'https://ojxtsjmowvocewzwglbl.supabase.co/storage/v1/object/public/images/site-assets/zoomteeth.jpg', 'Zoom Whitening'),
('digital-xrays', 'intro_image', 'https://ojxtsjmowvocewzwglbl.supabase.co/storage/v1/object/public/images/site-assets/dentalxray.jpg', 'X-Ray Machine'),
('dentures', 'intro_image', 'https://ojxtsjmowvocewzwglbl.supabase.co/storage/v1/object/public/images/site-assets/vid.mp4', 'Dentures Intro'),
('dentures', 'materials_image', 'https://images.unsplash.com/photo-1628177142898-93e36e4e3a50?auto=format&fit=crop&q=80&w=1000', 'Denture Materials'),
('gum-surgeries', 'intro_image', 'https://images.unsplash.com/photo-1653508310729-7d6d2e2fd6c9?auto=format&fit=crop&q=80&w=1000', 'Healthy Gums'),
('laminates-veneers', 'intro_image', 'https://trusteddentalcare.com/wp-content/uploads/2024/05/Porcelain-Veneers-Being-Placed.jpg', 'Veneers Intro')
ON CONFLICT (page_slug, section_key) DO UPDATE
SET image_url = EXCLUDED.image_url;
