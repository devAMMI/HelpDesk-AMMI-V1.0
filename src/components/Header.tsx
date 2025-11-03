import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Menu, X, LogOut, User as UserIcon, Building2 } from 'lucide-react';

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { user, logout } = useAuth();

  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-4">
            <img
              src="https://i.imgur.com/wfY0XQI.png"
              alt="AMMI"
              className="h-10 w-10 rounded-lg"
            />
            <div className="hidden sm:block">
              <h1 className="text-lg font-bold text-slate-900">AMMI HelpDesk</h1>
              <p className="text-xs text-slate-500">Corporate Support System</p>
            </div>
            {user?.company && (
              <div className="ml-4 pl-4 border-l border-slate-200 flex items-center gap-2">
                <Building2 className="w-4 h-4 text-slate-400" />
                <span className="text-sm font-semibold text-slate-700">{user.company.name}</span>
              </div>
            )}
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-3">
              <div className="text-right">
                <p className="text-sm font-semibold text-slate-900">{user?.full_name}</p>
                <p className="text-xs text-slate-500 capitalize">{user?.role}</p>
              </div>
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center text-white font-semibold shadow-md"
                style={{ backgroundColor: user?.avatar_color }}
              >
                {user?.full_name.charAt(0).toUpperCase()}
              </div>
            </div>

            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="p-2 rounded-lg hover:bg-slate-100 transition-colors"
            >
              {menuOpen ? <X className="w-6 h-6 text-slate-700" /> : <Menu className="w-6 h-6 text-slate-700" />}
            </button>
          </div>
        </div>
      </div>

      {menuOpen && (
        <div className="absolute top-16 right-0 w-64 bg-white border border-slate-200 rounded-bl-2xl shadow-xl">
          <div className="p-4 border-b border-slate-200 sm:hidden">
            <div className="flex items-center gap-3">
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center text-white font-semibold"
                style={{ backgroundColor: user?.avatar_color }}
              >
                {user?.full_name.charAt(0).toUpperCase()}
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-900">{user?.full_name}</p>
                <p className="text-xs text-slate-500 capitalize">{user?.role}</p>
              </div>
            </div>
            {user?.company && (
              <div className="mt-3 pt-3 border-t border-slate-100 flex items-center gap-2">
                <Building2 className="w-4 h-4 text-slate-400" />
                <span className="text-sm font-medium text-slate-700">{user.company.name}</span>
              </div>
            )}
          </div>
          <div className="p-2">
            <button
              onClick={() => {
                setMenuOpen(false);
              }}
              className="w-full flex items-center gap-3 px-4 py-3 text-slate-700 hover:bg-slate-50 rounded-lg transition-colors"
            >
              <UserIcon className="w-5 h-5" />
              <span className="text-sm font-medium">Profile</span>
            </button>
            <button
              onClick={() => {
                logout();
                setMenuOpen(false);
              }}
              className="w-full flex items-center gap-3 px-4 py-3 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
            >
              <LogOut className="w-5 h-5" />
              <span className="text-sm font-medium">Sign out</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
