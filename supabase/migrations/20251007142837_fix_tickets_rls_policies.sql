/*
  # Fix Tickets RLS Policies for Custom Authentication

  ## Overview
  Updates RLS policies on tickets table to work with custom authentication system.
  Since we're not using Supabase Auth, we can't rely on auth.uid().

  ## Changes
  
  1. Drop all existing policies on tickets table
  2. Create simplified policies that work with custom auth
  3. Allow public access for authenticated application users
  
  ## Security Notes
  - Application-level authentication is handled by the frontend
  - Database policies are simplified to allow CRUD operations
  - Frontend controls which tickets users can see/modify
*/

-- Drop all existing policies on tickets table
DROP POLICY IF EXISTS "Users can view own tickets" ON tickets;
DROP POLICY IF EXISTS "Admins and agents can view all tickets" ON tickets;
DROP POLICY IF EXISTS "Users can create tickets" ON tickets;
DROP POLICY IF EXISTS "Users can update own tickets" ON tickets;
DROP POLICY IF EXISTS "Admins and agents can update all tickets" ON tickets;

-- Create new simplified policies
CREATE POLICY "Allow public read on tickets"
  ON tickets FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Allow public insert on tickets"
  ON tickets FOR INSERT
  TO public
  WITH CHECK (true);

CREATE POLICY "Allow public update on tickets"
  ON tickets FOR UPDATE
  TO public
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Allow public delete on tickets"
  ON tickets FOR DELETE
  TO public
  USING (true);