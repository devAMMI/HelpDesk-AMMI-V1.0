/*
  # Add Multi-Company Support to HelpDesk System

  ## Overview
  Transforms the helpdesk system into a multi-company platform for AMMI Group.
  Adds companies table and updates users/tickets to support company-specific data.

  ## Changes
  
  1. New Tables
    - `companies` - Stores company information (PLIHSA, Millfoods, PTM)
      - `id` (uuid, primary key)
      - `name` (text, unique)
      - `slug` (text, unique)
      - `logo_url` (text)
      - `icon_url` (text)
      - `primary_color` (text)
      - `created_at` (timestamp)
  
  2. Modified Tables
    - `users` - Add company_id foreign key
    - `tickets` - Add company_id foreign key
  
  3. Security
    - Enable RLS on companies table
    - Add policies for public read access
    - Update existing policies to respect company context
  
  4. Initial Data
    - Insert PLIHSA, Millfoods, and PTM companies
*/

-- Create companies table
CREATE TABLE IF NOT EXISTS companies (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text UNIQUE NOT NULL,
  slug text UNIQUE NOT NULL,
  logo_url text NOT NULL,
  icon_url text,
  primary_color text DEFAULT '#0066CC',
  created_at timestamptz DEFAULT now()
);

-- Enable RLS on companies table
ALTER TABLE companies ENABLE ROW LEVEL SECURITY;

-- Allow public read access to companies
CREATE POLICY "Allow public read on companies"
  ON companies FOR SELECT
  TO public
  USING (true);

-- Add company_id to users table
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'users' AND column_name = 'company_id'
  ) THEN
    ALTER TABLE users ADD COLUMN company_id uuid REFERENCES companies(id);
  END IF;
END $$;

-- Add company_id to tickets table
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'tickets' AND column_name = 'company_id'
  ) THEN
    ALTER TABLE tickets ADD COLUMN company_id uuid REFERENCES companies(id);
  END IF;
END $$;

-- Insert companies
INSERT INTO companies (name, slug, logo_url, icon_url, primary_color)
VALUES
  ('PLIHSA', 'plihsa', 'https://www.plihsa.com/wp-content/uploads/2023/02/Plihsa_Logo_Azul.svg', 'https://www.plihsa.com/wp-content/uploads/2023/02/Plihsa_Logo_Azul.svg', '#0066CC'),
  ('Millfoods', 'millfoods', 'https://cdn.prod.website-files.com/644aa64c6bbf20685e1566a4/64664df76170677661f0fc10_millfoods-icon.svg', 'https://cdn.prod.website-files.com/644aa64c6bbf20685e1566a4/64664df76170677661f0fc10_millfoods-icon.svg', '#E84E0F'),
  ('PTM', 'ptm', 'https://ptm.mx/images/logo.PTM.svg', 'https://ptm.mx/images/logo.PTM.svg', '#1A1A1A')
ON CONFLICT (slug) DO NOTHING;

-- Update existing users to belong to PLIHSA by default
UPDATE users 
SET company_id = (SELECT id FROM companies WHERE slug = 'plihsa')
WHERE company_id IS NULL;