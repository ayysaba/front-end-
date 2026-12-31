import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  BarChart3,
  CheckCircle2,
  Clock,
  Circle,
  Printer,
  Download,
  Heart,
  Send,
  Sparkles,
  Loader2,
  Trash2,
  Trophy,
  Award,
} from 'lucide-react';
import api from '../api/api';
import { LoadingState, ErrorBanner } from '../components/StatusMessage';
import FocusTimer from '../components/FocusTimer';
import ProfessionQuiz from '../components/ProfessionQuiz';

export default function DashboardPage() {
  const [items, setItems] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // AI Chat state
  const [chatInput, setChatInput] = useState('');
  const [chatLoading, setChatLoading] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: 'ai',
      text: 'გამარჯობა! ვარ შენი FuturePath AI მენტორი. მკითხე ნებისმიერი რამ ციფრულ პროფესიებზე, უნარებზე ან სწავლის დაწყებაზე.',
    },
  ]);

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      try {
        const res = await api.get('/roadmap');
        setItems(res.data?.data || []);
      } catch (err) {
        setError(err.response?.data?.message || 'სტატისტიკის ჩატვირთვა ვერ მოხერხდა.');
      } finally {
        setLoading(false);
      }
    };
    loadData();

    try {
      const savedFavs = JSON.parse(localStorage.getItem('fp_favorites') || '[]');
      setFavorites(Array.isArray(savedFavs) ? savedFavs : []);
    } catch {
      setFavorites([]);
    }
  }, []);

  const planned = items.filter((i) => i.status === 'დაგეგმილი').length;
  const inProgress = items.filter((i) => i.status === 'პროცესში').length;
  const completed = items.filter((i) => i.status === 'დასრულებული').length;
  const total = items.length;
  const percent = total ? Math.round((completed / total) * 100) : 0;

  // Gamification: XP, Level, Rank & Badges
  const xp = completed * 100 + inProgress * 25;
  const level = Math.floor(xp / 200) + 1;
  const xpInLevel = xp % 200;
  const rank =
    xp >= 600
      ? 'მომავლის არქიტექტორი'
      : xp >= 400
      ? 'ციფრული ნავიგატორი'
      : xp >= 200
      ? 'ტექნო-მკვლევარი'
      : 'კოსმონავტი დამწყები';

  const badges = [
    { label: 'პირველი ნაბიჯი', unlocked: total >= 1 },
    { label: 'AI მოგზაური', unlocked: items.some((i) => i.source === 'ai') },
    { label: '3 დასრულებული', unlocked: completed >= 3 },
    { label: '500+ XP', unlocked: xp >= 500 },
  ];

  const removeFavorite = (slug) => {
    const updated = favorites.filter((f) => f.slug !== slug);
    setFavorites(updated);
    localStorage.setItem('fp_favorites', JSON.stringify(updated));
  };

  const handleExportJSON = () => {
    const blob = new Blob([JSON.stringify(items, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'futurepath-roadmap.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    const text = chatInput.trim();
    if (!text || chatLoading) return;

    setMessages((prev) => [...prev, { role: 'user', text }]);
    setChatInput('');
    setChatLoading(true);

    try {
      const res = await api.post('/ai/chat', { message: text });
      setMessages((prev) => [
        ...prev,
        { role: 'ai', text: res.data?.reply || 'პასუხის მიღება ვერ მოხერხდა.' },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: 'ai', text: 'სამწუხაროდ შეცდომა მოხდა. სცადე კიდევ ერთხელ.' },
      ]);
    } finally {
      setChatLoading(false);
    }
  };

  if (loading) return <LoadingState message="Dashboard იტვირთება..." />;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="flex items-center gap-2 text-3xl font-extrabold text-white">
            <BarChart3 className="h-7 w-7 text-sky-400" />
            Dashboard & AI მენტორი
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            შენი სტატისტიკა, ფავორიტი პროფესიები, ექსპორტი და პირადი AI ასისტენტი
          </p>
        </div>

        <div className="flex flex-wrap gap-2 print:hidden">
          <button
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2 text-xs font-semibold text-slate-200 transition hover:bg-slate-800"
          >
            <Printer className="h-4 w-4 text-sky-400" />
            PDF / ბეჭდვა
          </button>
          <button
            onClick={handleExportJSON}
            disabled={items.length === 0}
            className="inline-flex items-center gap-1.5 rounded-xl bg-sky-500 px-4 py-2 text-xs font-semibold text-white transition hover:bg-sky-400 disabled:opacity-50"
          >
            <Download className="h-4 w-4" />
            JSON ექსპორტი
          </button>
        </div>
      </div>

      {error && (
        <div className="mt-5">
          <ErrorBanner message={error} onClose={() => setError('')} />
        </div>
      )}

      {/* Stat Cards */}
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-slate-800 bg-slate-900/75 p-5">
          <p className="text-xs font-medium text-slate-400">საერთო პროგრესი</p>
          <p className="mt-2 text-3xl font-extrabold text-sky-400">{percent}%</p>
          <p className="mt-1 text-xs text-slate-500">{completed} / {total} დასრულებული</p>
        </div>
        <div className="rounded-2xl border border-slate-800 bg-slate-900/75 p-5">
          <p className="flex items-center gap-1.5 text-xs font-medium text-slate-400">
            <Circle className="h-3.5 w-3.5 text-slate-400" />
            დაგეგმილი
          </p>
          <p className="mt-2 text-3xl font-extrabold text-white">{planned}</p>
        </div>
        <div className="rounded-2xl border border-slate-800 bg-slate-900/75 p-5">
          <p className="flex items-center gap-1.5 text-xs font-medium text-slate-400">
            <Clock className="h-3.5 w-3.5 text-amber-400" />
            პროცესში
          </p>
          <p className="mt-2 text-3xl font-extrabold text-amber-300">{inProgress}</p>
        </div>
        <div className="rounded-2xl border border-slate-800 bg-slate-900/75 p-5">
          <p className="flex items-center gap-1.5 text-xs font-medium text-slate-400">
            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
            დასრულებული
          </p>
          <p className="mt-2 text-3xl font-extrabold text-emerald-300">{completed}</p>
        </div>
      </div>

      {/* Gamification XP & Badges */}
      <section className="mt-6 rounded-3xl border border-indigo-500/30 bg-gradient-to-r from-slate-900/90 via-indigo-950/40 to-slate-900/90 p-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-4">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-500/20 text-indigo-300">
              <Trophy className="h-6 w-6" />
            </span>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-sky-400">
                Level {level} · {rank}
              </p>
              <p className="text-xl font-extrabold text-white">{xp} XP</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {badges.map((b) => (
              <span
                key={b.label}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium ${
                  b.unlocked
                    ? 'border-emerald-500/40 bg-emerald-500/15 text-emerald-300'
                    : 'border-slate-700 bg-slate-900/70 text-slate-500'
                }`}
              >
                <Award className="h-3.5 w-3.5" />
                {b.label}
              </span>
            ))}
          </div>
        </div>
        <div className="mt-4">
          <div className="flex justify-between text-[11px] text-slate-400">
            <span>შემდეგ დონემდე</span>
            <span>{xpInLevel} / 200 XP</span>
          </div>
          <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-slate-800">
            <div
              className="h-full rounded-full bg-gradient-to-r from-sky-500 to-indigo-400 transition-all duration-300"
              style={{ width: `${(xpInLevel / 200) * 100}%` }}
            />
          </div>
        </div>
      </section>

      {/* Main 2-column grid */}
      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        {/* Favorites */}
        <section className="rounded-3xl border border-slate-800 bg-slate-900/75 p-6">
          <div className="flex items-center justify-between">
            <h2 className="flex items-center gap-2 text-lg font-bold text-white">
              <Heart className="h-5 w-5 text-rose-400" />
              ფავორიტი პროფესიები ({favorites.length})
            </h2>
            <Link to="/" className="text-xs font-medium text-sky-400 hover:text-sky-300">
              კატალოგი →
            </Link>
          </div>

          {favorites.length === 0 ? (
            <p className="mt-4 rounded-xl border border-dashed border-slate-700 bg-slate-950/50 p-6 text-center text-sm text-slate-400">
              ჯერ არ შეგინახავს ფავორიტი პროფესიები. დააჭირე გულის იკონას მთავარ გვერდზე!
            </p>
          ) : (
            <div className="mt-4 space-y-2.5">
              {favorites.map((fav) => (
                <div
                  key={fav.slug}
                  className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-950/70 px-4 py-3"
                >
                  <div>
                    <Link
                      to={`/professions/${fav.slug}`}
                      className="text-sm font-semibold text-white hover:text-sky-300"
                    >
                      {fav.title}
                    </Link>
                    <p className="text-xs text-slate-400">{fav.category}</p>
                  </div>
                  <button
                    onClick={() => removeFavorite(fav.slug)}
                    className="rounded-lg p-1.5 text-slate-400 hover:bg-rose-500/10 hover:text-rose-400"
                    title="წაშლა ფავორიტებიდან"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* AI Chat Mentor */}
        <section className="flex flex-col rounded-3xl border border-slate-800 bg-slate-900/75 p-6 print:hidden">
          <h2 className="flex items-center gap-2 text-lg font-bold text-white">
            <Sparkles className="h-5 w-5 text-sky-400" />
            AI ჩატ-მენტორი
          </h2>

          <div className="mt-4 flex h-64 flex-col gap-2.5 overflow-y-auto rounded-2xl border border-slate-800 bg-slate-950/70 p-4">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm ${
                  msg.role === 'user'
                    ? 'ml-auto bg-sky-500 text-white'
                    : 'bg-slate-800 text-slate-200'
                }`}
              >
                {msg.text}
              </div>
            ))}
            {chatLoading && (
              <div className="flex items-center gap-2 text-xs text-slate-400">
                <Loader2 className="h-3.5 w-3.5 animate-spin text-sky-400" />
                AI ფიქრობს...
              </div>
            )}
          </div>

          <form onSubmit={handleSendMessage} className="mt-3 flex gap-2">
            <input
              type="text"
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              placeholder="დასვი შეკითხვა პროფესიაზე..."
              className="flex-1 rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white outline-none focus:border-sky-500"
            />
            <button
              type="submit"
              disabled={chatLoading}
              className="inline-flex items-center justify-center rounded-xl bg-sky-500 px-4 py-2.5 text-white transition hover:bg-sky-400 disabled:opacity-50"
              aria-label="გაგზავნა"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </section>
      </div>

      {/* Quiz & Pomodoro Focus Timer */}
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <div className="min-w-0">
          <ProfessionQuiz />
        </div>
        <div className="min-w-0">
          <FocusTimer />
        </div>
      </div>
    </div>
  );
}
