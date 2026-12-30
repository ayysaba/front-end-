import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { LogIn, UserPlus, Loader2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { ErrorBanner } from '../components/StatusMessage';

export default function AuthPage() {
  const { login, register } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from || '/roadmap';

  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (isRegister && name.trim().length < 2) {
      setError('სახელი უნდა შედგებოდეს მინიმუმ 2 სიმბოლოსგან.');
      return;
    }
    if (!email.includes('@')) {
      setError('გთხოვთ შეიყვანოთ სწორი ელფოსტა.');
      return;
    }
    if (password.length < 6) {
      setError('პაროლი უნდა შედგებოდეს მინიმუმ 6 სიმბოლოსგან.');
      return;
    }

    setLoading(true);
    try {
      if (isRegister) {
        await register(name.trim(), email.trim(), password);
      } else {
        await login(email.trim(), password);
      }
      navigate(from, { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || 'ავტორიზაცია ვერ მოხერხდა.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto flex max-w-md flex-col justify-center px-4 py-12 sm:py-16">
      <div className="rounded-3xl border border-slate-800 bg-slate-900/85 p-6 sm:p-8">
        <h1 className="text-2xl font-extrabold text-white">
          {isRegister ? 'ანგარიშის შექმნა' : 'სისტემაში შესვლა'}
        </h1>
        <p className="mt-1.5 text-sm text-slate-400">
          {isRegister
            ? 'შექმენი ანგარიში შენი AI Roadmap-ის შესანახად'
            : 'შედი შენს FuturePath AI ანგარიშში'}
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <ErrorBanner message={error} onClose={() => setError('')} />

          {isRegister && (
            <div>
              <label className="mb-1.5 block text-xs font-medium text-slate-300">სახელი</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="შენი სახელი"
                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-2.5 text-sm text-white outline-none focus:border-sky-500"
              />
            </div>
          )}

          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-300">ელფოსტა</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@example.com"
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-2.5 text-sm text-white outline-none focus:border-sky-500"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-300">პაროლი</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="მინიმუმ 6 სიმბოლო"
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-2.5 text-sm text-white outline-none focus:border-sky-500"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-sky-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-sky-500/25 transition hover:bg-sky-400 disabled:opacity-60"
          >
            {loading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : isRegister ? (
              <UserPlus className="h-4 w-4" />
            ) : (
              <LogIn className="h-4 w-4" />
            )}
            {isRegister ? 'რეგისტრაცია' : 'შესვლა'}
          </button>
        </form>

        <div className="mt-6 text-center text-sm text-slate-400">
          {isRegister ? 'უკვე გაქვს ანგარიში?' : 'ჯერ არ გაქვს ანგარიში?'}{' '}
          <button
            type="button"
            onClick={() => {
              setIsRegister((prev) => !prev);
              setError('');
            }}
            className="font-semibold text-sky-400 hover:text-sky-300"
          >
            {isRegister ? 'შესვლა' : 'რეგისტრაცია'}
          </button>
        </div>
      </div>
    </div>
  );
}
