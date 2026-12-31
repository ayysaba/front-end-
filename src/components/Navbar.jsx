import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Compass, Menu, X, LogOut, User, Sparkles, Map, BarChart3 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import TbcLogo from './TbcLogo';

export default function Navbar() {
  const { user, isAuthenticated, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    setMenuOpen(false);
    navigate('/');
  };

  const navLinkClass = ({ isActive }) =>
    `flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition ${
      isActive
        ? 'bg-sky-500/15 text-sky-300'
        : 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-slate-950/85 backdrop-blur-md">
      <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between gap-4 px-5 py-3 sm:px-8 lg:px-10">
        <div className="flex items-center gap-4">
          <Link to="/" className="flex items-center gap-2 text-white">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-sky-500 to-indigo-600 shadow-lg shadow-sky-500/20">
              <Compass className="h-5 w-5 text-white" />
            </span>
            <span className="text-lg font-extrabold tracking-tight">
              FuturePath <span className="text-sky-400">AI</span>
            </span>
          </Link>
          <div className="hidden border-l border-slate-800 pl-3 sm:block">
            <TbcLogo compact />
          </div>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-3 md:flex lg:gap-5">
          <NavLink to="/" end className={navLinkClass}>
            პროფესიები
          </NavLink>
          <NavLink to="/ai-navigator" className={navLinkClass}>
            <Sparkles className="h-4 w-4 text-sky-400" />
            AI ნავიგატორი
          </NavLink>
          <NavLink to="/roadmap" className={navLinkClass}>
            <Map className="h-4 w-4" />
            ჩემი Roadmap
          </NavLink>
          <NavLink to="/dashboard" className={navLinkClass}>
            <BarChart3 className="h-4 w-4" />
            Dashboard
          </NavLink>
        </nav>

        {/* Desktop Auth */}
        <div className="hidden items-center gap-3 md:flex">
          {isAuthenticated ? (
            <>
              <span className="flex items-center gap-1.5 rounded-full border border-slate-800 bg-slate-900 px-3 py-1.5 text-xs font-medium text-slate-300">
                <User className="h-3.5 w-3.5 text-sky-400" />
                {user?.name}
              </span>
              <button
                onClick={handleLogout}
                className="flex items-center gap-1.5 rounded-lg border border-slate-700 px-3 py-1.5 text-xs font-medium text-slate-300 transition hover:border-rose-500/50 hover:text-rose-300"
              >
                <LogOut className="h-3.5 w-3.5" />
                გასვლა
              </button>
            </>
          ) : (
            <Link
              to="/auth"
              className="rounded-lg bg-sky-500 px-4 py-2 text-sm font-semibold text-white shadow-md shadow-sky-500/20 transition hover:bg-sky-400"
            >
              შესვლა
            </Link>
          )}
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setMenuOpen((prev) => !prev)}
          className="rounded-lg border border-slate-800 p-2 text-slate-300 hover:bg-slate-800 md:hidden"
          aria-label="მენიუ"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="border-t border-slate-800 bg-slate-950 px-4 py-4 md:hidden">
          <div className="flex flex-col gap-1.5">
            <NavLink to="/" end className={navLinkClass} onClick={() => setMenuOpen(false)}>
              პროფესიები
            </NavLink>
            <NavLink to="/ai-navigator" className={navLinkClass} onClick={() => setMenuOpen(false)}>
              <Sparkles className="h-4 w-4 text-sky-400" />
              AI ნავიგატორი
            </NavLink>
            <NavLink to="/roadmap" className={navLinkClass} onClick={() => setMenuOpen(false)}>
              <Map className="h-4 w-4" />
              ჩემი Roadmap
            </NavLink>
            <NavLink to="/dashboard" className={navLinkClass} onClick={() => setMenuOpen(false)}>
              <BarChart3 className="h-4 w-4" />
              Dashboard
            </NavLink>
          </div>
          <div className="mt-4 flex flex-col gap-3 border-t border-slate-800 pt-4">
            <TbcLogo compact />
            {isAuthenticated ? (
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-300">{user?.name}</span>
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-1.5 rounded-lg border border-slate-700 px-3 py-1.5 text-xs font-medium text-rose-300"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  გასვლა
                </button>
              </div>
            ) : (
              <Link
                to="/auth"
                onClick={() => setMenuOpen(false)}
                className="w-full rounded-lg bg-sky-500 px-4 py-2 text-center text-sm font-semibold text-white"
              >
                შესვლა / რეგისტრაცია
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
