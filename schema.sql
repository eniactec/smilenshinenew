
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
            -- Find slots that will clash (same date/time) if we move them to primary_id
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

                -- Delete the colliding duplicate slot (since primary already has one)
                DELETE FROM availability_slots WHERE id = collision.dup_id;
            END LOOP;

            -- 3. Reassign remaining (non-colliding) availability_slots to the survivor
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
