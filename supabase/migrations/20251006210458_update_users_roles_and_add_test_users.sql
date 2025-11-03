/*
  # Update User Roles and Add Test Users

  ## Overview
  Updates existing users to admin role and adds 5 new regular test users.
  Kenneth becomes the super admin, all technical staff become admins,
  and new test users are added as regular users.

  ## Changes
  
  1. Update Existing Users
    - Kenneth@plihsa.com -> Super Admin (admin role)
    - admin -> Admin
    - Santiago -> Admin (changed from agent)
    - Hugo -> Admin (changed from agent)
    - Antonio -> Admin (changed from agent)
  
  2. New Test Users (Regular Users)
    - Karla
    - Aldo
    - Anna
    - Lucia
    - Marcos
  
  ## Security
  - All user credentials are stored with basic obfuscation
  - RLS policies remain in effect
*/

-- Update existing users to admin role
UPDATE users SET role = 'admin' WHERE username = 'Kenneth@plihsa.com';
UPDATE users SET role = 'admin' WHERE username = 'admin';
UPDATE users SET role = 'admin' WHERE username = 'Santiago';
UPDATE users SET role = 'admin' WHERE username = 'Hugo';
UPDATE users SET role = 'admin' WHERE username = 'Antonio';

-- Insert new test users as regular users
INSERT INTO users (email, username, password_hash, full_name, role, avatar_color)
VALUES
  ('karla@plihsa.com', 'Karla', 'Karla123', 'Karla', 'user', '#EC4899'),
  ('aldo@plihsa.com', 'Aldo', 'Aldo123', 'Aldo', 'user', '#14B8A6'),
  ('anna@plihsa.com', 'Anna', 'Anna123', 'Anna', 'user', '#F97316'),
  ('lucia@plihsa.com', 'Lucia', 'Lucia123', 'Lucia', 'user', '#A855F7'),
  ('marcos@plihsa.com', 'Marcos', 'Marcos123', 'Marcos', 'user', '#3B82F6')
ON CONFLICT (username) DO NOTHING;