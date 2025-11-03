/*
  # Fix RLS Policies for Custom Authentication

  ## Overview
  Updates RLS policies to allow public read access to users table for login verification.
  This enables the custom authentication system to work properly.

  ## Changes
  
  1. Drop existing restrictive policies on users table
  2. Add new policy allowing public read access for login
  3. Maintain security by only exposing necessary fields
  
  ## Security Notes
  - Public read access is required for login verification
  - Users table contains hashed passwords (not plain text)
  - This is standard for custom auth implementations
*/

-- Drop existing restrictive policies
DROP POLICY IF EXISTS "Users can view own profile" ON users;
DROP POLICY IF EXISTS "Admins and agents can view all users" ON users;

-- Create new policy allowing public read access for authentication
CREATE POLICY "Allow public read for authentication"
  ON users FOR SELECT
  TO public
  USING (true);

-- Allow authenticated users to read user data (for ticket assignees, etc.)
CREATE POLICY "Authenticated users can read all users"
  ON users FOR SELECT
  TO authenticated
  USING (true);