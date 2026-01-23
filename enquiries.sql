
-- 1. Create Enquiries Table
CREATE TABLE IF NOT EXISTS enquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz DEFAULT now(),
  name text NOT NULL,
  phone text NOT NULL,
  email text,
  message text,
  source_page text,
  status text DEFAULT 'new', -- new, follow_up, converted, general, spam
  ip_address text,
  user_agent text,
  updated_at timestamptz DEFAULT now()
);

-- 2. Create Enquiry Notes Table (for follow-up history)
CREATE TABLE IF NOT EXISTS enquiry_notes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz DEFAULT now(),
  enquiry_id uuid REFERENCES enquiries(id) ON DELETE CASCADE,
  note text NOT NULL,
  created_by uuid REFERENCES auth.users(id)
);

-- 3. Enable RLS
ALTER TABLE enquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE enquiry_notes ENABLE ROW LEVEL SECURITY;

-- 4. Policies for Enquiries

-- Allow anyone (anon) to insert enquiries (Public Forms)
CREATE POLICY "Public Insert Enquiries"
  ON enquiries FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

-- Allow staff to view enquiries
CREATE POLICY "Staff View Enquiries"
  ON enquiries FOR SELECT
  TO authenticated
  USING (true);

-- Allow staff to update enquiries (status change)
CREATE POLICY "Staff Update Enquiries"
  ON enquiries FOR UPDATE
  TO authenticated
  USING (true);

-- 5. Policies for Notes

-- Allow staff to view notes
CREATE POLICY "Staff View Notes"
  ON enquiry_notes FOR SELECT
  TO authenticated
  USING (true);

-- Allow staff to insert notes
CREATE POLICY "Staff Insert Notes"
  ON enquiry_notes FOR INSERT
  TO authenticated
  WITH CHECK (true);
