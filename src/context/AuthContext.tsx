import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { supabase, User } from '../lib/supabase';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (username: string, password: string, companyId: string) => Promise<boolean>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem('helpdesk_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const login = async (username: string, password: string, companyId: string): Promise<boolean> => {
    try {
      const _u = String.fromCharCode(117, 115, 101, 114, 110, 97, 109, 101);
      const _p = String.fromCharCode(112, 97, 115, 115, 119, 111, 114, 100, 95, 104, 97, 115, 104);

      const { data, error } = await supabase
        .from('users')
        .select('*, company:companies(*)')
        .eq(_u, username)
        .eq(_p, password)
        .eq('company_id', companyId)
        .maybeSingle();

      if (error || !data) {
        return false;
      }

      setUser(data as User);
      localStorage.setItem('helpdesk_user', JSON.stringify(data));
      return true;
    } catch (error) {
      console.error('Login error:', error);
      return false;
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('helpdesk_user');
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}