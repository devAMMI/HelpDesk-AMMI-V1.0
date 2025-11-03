import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { supabase, Company } from '../lib/supabase';
import { Lock, User, Building2 } from 'lucide-react';

export function LoginPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [selectedCompany, setSelectedCompany] = useState<string>('');
  const [companies, setCompanies] = useState<Company[]>([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();

  useEffect(() => {
    fetchCompanies();
  }, []);

  const fetchCompanies = async () => {
    try {
      const { data, error } = await supabase
        .from('companies')
        .select('*')
        .order('name');

      if (error) throw error;
      setCompanies(data || []);
    } catch (error) {
      console.error('Error fetching companies:', error);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!selectedCompany) {
      setError('Please select a company');
      return;
    }

    setLoading(true);

    const success = await login(username, password, selectedCompany);

    if (!success) {
      setError('Invalid username or password');
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex">
      <div className="flex-1 flex flex-col justify-center px-4 sm:px-6 lg:px-20 xl:px-24">
        <div className="mx-auto w-full max-w-lg">
          <div className="bg-white rounded-3xl shadow-2xl p-8 sm:p-12">
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center mb-6">
                <img
                  src="https://i.imgur.com/wfY0XQI.png"
                  alt="AMMI"
                  className="h-20 w-20 rounded-2xl shadow-lg"
                />
              </div>
              <h1 className="text-3xl font-bold text-slate-900 mb-2">AMMI HelpDesk</h1>
              <p className="text-slate-600">Corporate Support System</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="company" className="block text-sm font-semibold text-slate-700 mb-3">
                  Select Company
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {companies.map((company) => (
                    <button
                      key={company.id}
                      type="button"
                      onClick={() => setSelectedCompany(company.id)}
                      className={`relative p-4 rounded-xl border-2 transition-all ${
                        selectedCompany === company.id
                          ? 'border-blue-500 bg-blue-50 shadow-lg scale-105'
                          : 'border-slate-200 hover:border-slate-300 hover:shadow-md'
                      }`}
                    >
                      <div className="flex flex-col items-center gap-2">
                        <img
                          src={company.icon_url}
                          alt={company.name}
                          className="h-12 w-12 object-contain"
                        />
                        <span className="text-xs font-semibold text-slate-700">
                          {company.name}
                        </span>
                      </div>
                      {selectedCompany === company.id && (
                        <div className="absolute top-2 right-2 w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center">
                          <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                        </div>
                      )}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label htmlFor="username" className="block text-sm font-semibold text-slate-700 mb-2">
                  Username
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <User className="h-5 w-5 text-slate-400" />
                  </div>
                  <input
                    id="username"
                    name="username"
                    type="text"
                    required
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="block w-full pl-12 pr-4 py-3.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-slate-900 placeholder-slate-400"
                    placeholder="Enter your username"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="password" className="block text-sm font-semibold text-slate-700 mb-2">
                  Password
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Lock className="h-5 w-5 text-slate-400" />
                  </div>
                  <input
                    id="password"
                    name="password"
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="block w-full pl-12 pr-4 py-3.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-slate-900 placeholder-slate-400"
                    placeholder="Enter your password"
                  />
                </div>
              </div>

              {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl text-sm font-medium">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full flex justify-center py-3.5 px-4 border border-transparent rounded-xl shadow-lg text-base font-semibold text-white bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'Signing in...' : 'Sign in'}
              </button>
            </form>
          </div>
        </div>
      </div>

      <div className="hidden lg:block relative flex-1">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: 'url(https://i.imgur.com/VYSrhKq.jpeg)' }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-slate-900/90 via-slate-800/80 to-slate-900/90"></div>
        </div>
        <div className="absolute inset-0 flex items-center justify-center p-12">
          <div className="text-center max-w-2xl">
            <div className="mb-8">
              <img
                src="https://i.imgur.com/wfY0XQI.png"
                alt="AMMI Group"
                className="h-24 w-24 mx-auto rounded-2xl shadow-2xl mb-6"
              />
              <h2 className="text-5xl font-bold text-white mb-4">
                AMMI Group
              </h2>
              <p className="text-xl text-blue-200 mb-8">
                Corporate HelpDesk System
              </p>
            </div>

            <div className="flex items-center justify-center gap-8 mb-8">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 hover:bg-white/20 transition-all">
                <img
                  src="https://www.plihsa.com/wp-content/uploads/2023/02/Plihsa_Logo_Azul.svg"
                  alt="PLIHSA"
                  className="h-16 brightness-0 invert"
                />
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 hover:bg-white/20 transition-all">
                <img
                  src="https://cdn.prod.website-files.com/644aa64c6bbf20685e1566a4/64664df76170677661f0fc10_millfoods-icon.svg"
                  alt="Millfoods"
                  className="h-16"
                />
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 hover:bg-white/20 transition-all">
                <img
                  src="https://ptm.mx/images/logo.PTM.svg"
                  alt="PTM"
                  className="h-16 brightness-0 invert"
                />
              </div>
            </div>

            <div className="space-y-4 text-left bg-white/5 backdrop-blur-sm rounded-2xl p-8">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                  <Building2 className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white mb-1">Multi-Company Support</h3>
                  <p className="text-blue-200 text-sm">
                    Unified helpdesk platform for PLIHSA, Millfoods, and PTM
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
