import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface Company {
  id: string;
  name: string;
  slug: string;
  logo_url: string;
  icon_url: string;
  primary_color: string;
  created_at: string;
}

export interface User {
  id: string;
  email: string;
  username: string;
  full_name: string;
  role: 'user' | 'admin' | 'agent';
  avatar_color: string;
  company_id: string;
  created_at: string;
  company?: Company;
}

export interface Ticket {
  id: string;
  ticket_number: number;
  title: string;
  description: string;
  category: string;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  status: 'open' | 'in_progress' | 'pending' | 'resolved' | 'closed';
  created_by: string;
  assigned_to: string | null;
  company_id: string;
  created_at: string;
  updated_at: string;
  resolved_at: string | null;
  creator?: User;
  assignee?: User;
  company?: Company;
}
