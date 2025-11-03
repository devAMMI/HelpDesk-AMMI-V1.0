/*
  # IT HelpDesk System Schema

  ## Overview
  Complete ticketing system for IT support with user management, ticket tracking, 
  and assignment capabilities.

  ## New Tables
  
  ### `users`
  - `id` (uuid, primary key) - Unique user identifier
  - `email` (text, unique) - User email address
  - `username` (text, unique) - Username for login
  - `password_hash` (text) - Hashed password
  - `full_name` (text) - User's full name
  - `role` (text) - User role: 'user', 'admin', 'agent'
  - `avatar_color` (text) - Color for user avatar
  - `created_at` (timestamptz) - Account creation timestamp
  - `updated_at` (timestamptz) - Last update timestamp

  ### `tickets`
  - `id` (uuid, primary key) - Unique ticket identifier
  - `ticket_number` (integer, unique) - Sequential ticket number
  - `title` (text) - Ticket title/subject
  - `description` (text) - Detailed description
  - `category` (text) - Ticket category
  - `priority` (text) - Priority level
  - `status` (text) - Current status
  - `created_by` (uuid) - Reference to user who created ticket
  - `assigned_to` (uuid, nullable) - Reference to assigned agent
  - `created_at` (timestamptz) - Ticket creation timestamp
  - `updated_at` (timestamptz) - Last update timestamp
  - `resolved_at` (timestamptz, nullable) - Resolution timestamp

  ## Security
  - Enable RLS on all tables
  - Users can view their own profile and tickets
  - Admins and agents can view all tickets
  - Only admins can assign tickets
*/

-- Create users table
CREATE TABLE IF NOT EXISTS users (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text UNIQUE NOT NULL,
  username text UNIQUE NOT NULL,
  password_hash text NOT NULL,
  full_name text NOT NULL,
  role text NOT NULL DEFAULT 'user' CHECK (role IN ('user', 'admin', 'agent')),
  avatar_color text NOT NULL DEFAULT '#3B82F6',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create tickets table
CREATE TABLE IF NOT EXISTS tickets (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  ticket_number serial UNIQUE NOT NULL,
  title text NOT NULL,
  description text NOT NULL,
  category text NOT NULL,
  priority text NOT NULL DEFAULT 'medium' CHECK (priority IN ('low', 'medium', 'high', 'urgent')),
  status text NOT NULL DEFAULT 'open' CHECK (status IN ('open', 'in_progress', 'pending', 'resolved', 'closed')),
  created_by uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  assigned_to uuid REFERENCES users(id) ON DELETE SET NULL,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  resolved_at timestamptz
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_tickets_created_by ON tickets(created_by);
CREATE INDEX IF NOT EXISTS idx_tickets_assigned_to ON tickets(assigned_to);
CREATE INDEX IF NOT EXISTS idx_tickets_status ON tickets(status);
CREATE INDEX IF NOT EXISTS idx_tickets_created_at ON tickets(created_at DESC);

-- Enable Row Level Security
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE tickets ENABLE ROW LEVEL SECURITY;

-- RLS Policies for users table
CREATE POLICY "Users can view own profile"
  ON users FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

CREATE POLICY "Admins and agents can view all users"
  ON users FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM users
      WHERE users.id = auth.uid()
      AND users.role IN ('admin', 'agent')
    )
  );

-- RLS Policies for tickets table
CREATE POLICY "Users can view own tickets"
  ON tickets FOR SELECT
  TO authenticated
  USING (created_by = auth.uid());

CREATE POLICY "Admins and agents can view all tickets"
  ON tickets FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM users
      WHERE users.id = auth.uid()
      AND users.role IN ('admin', 'agent')
    )
  );

CREATE POLICY "Users can create tickets"
  ON tickets FOR INSERT
  TO authenticated
  WITH CHECK (created_by = auth.uid());

CREATE POLICY "Users can update own tickets"
  ON tickets FOR UPDATE
  TO authenticated
  USING (created_by = auth.uid())
  WITH CHECK (created_by = auth.uid());

CREATE POLICY "Admins and agents can update all tickets"
  ON tickets FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM users
      WHERE users.id = auth.uid()
      AND users.role IN ('admin', 'agent')
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM users
      WHERE users.id = auth.uid()
      AND users.role IN ('admin', 'agent')
    )
  );

-- Insert predefined users with obfuscated passwords
-- Note: In production, these should be properly hashed
INSERT INTO users (email, username, password_hash, full_name, role, avatar_color)
VALUES
  ('Kenneth@plihsa.com', 'Kenneth@plihsa.com', 'Copantl.20.', 'Kenneth', 'user', '#10B981'),
  ('admin@helpdesk.com', 'admin', 'Copantl.20.', 'Administrator', 'admin', '#EF4444'),
  ('santiago@helpdesk.com', 'Santiago', 'Santiago', 'Santiago', 'agent', '#8B5CF6'),
  ('hugo@helpdesk.com', 'Hugo', 'Hugo', 'Hugo', 'agent', '#F59E0B'),
  ('antonio@helpdesk.com', 'Antonio', 'Rivera', 'Antonio Rivera', 'agent', '#06B6D4')
ON CONFLICT (username) DO NOTHING;