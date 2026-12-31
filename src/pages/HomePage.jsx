import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Search,
  Sparkles,
  ArrowRight,
  Brain,
  Code2,
  Shield,
  Cloud,
  Palette,
  Cpu,
  TrendingUp,
  Heart,
} from 'lucide-react';
import api from '../api/api';
import { LoadingState, ErrorBanner, EmptyState } from '../components/StatusMessage';

const CATEGORIES = [
  'ყველა',
  'ხელოვნური ინტელექტი',
  'ვებ დეველოპმენტი',
  'კიბერუსაფრთხოება',
  'ქლაუდ ტექნოლოგიები',
  'დიზაინი და პროდუქტი',
];

const iconMap = {
  brain: Brain,
  code: Code2,
  shield: Shield,
  sparkles: Sparkles,
  cloud: Cloud,
  palette: Palette,
  cpu: Cpu,
};

export default function HomePage() {
  const [professions, setProfessions] = useState([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('ყველა');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [favorites, setFavorites] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('fp_favorites') || '[]');
      return Array.isArray(saved) ? saved : [];
    } catch {
      return [];
    }
  });

  const toggleFavorite = (e, prof) => {
    e.preventDefault();
    e.stopPropagation();
    const exists = favorites.some((f) => f.slug === prof.slug);
    const updated = exists
      ? favorites.filter((f) => f.slug !== prof.slug)
      : [...favorites, { slug: prof.slug, title: prof.title, category: prof.category }];
    setFavorites(updated);
    localStorage.setItem('fp_favorites', JSON.stringify(updated));
  };

  useEffect(() => {
    const fetchProfessions = async () => {
      setLoading(true);
      setError('');
      try {
        const res = await api.get('/professions', {
          params: {
            search: search.trim() || undefined,
            category: category !== 'ყველა' ? category : undefined,
          },
        });
        setProfessions(res.data?.data || []);
      } catch (err) {
        setError(
          err.response?.data?.message ||
            'პროფესიების ჩატვირთვა ვერ მოხერხდა. შეამოწმეთ სერვერის კავშირი.'
        );
      } finally {
        setLoading(false);
      }
    };

    const timer = setTimeout(fetchProfessions, 250);
    return () => clearTimeout(timer);
  }, [search, category]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-3xl border border-slate-800 bg-gradient-to-br from-slate-900 via-slate-900 to-sky-950/60 p-6 sm:p-10 md:p-12">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-500/30 bg-sky-500/10 px-3 py-1 text-xs font-semibold text-sky-300">
            <Sparkles className="h-3.5 w-3.5" />
            Google Gemini AI-ით გაძლიერებული ნავიგატორი
          </span>
          <h1 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl">
            აღმოაჩინე შენი <span className="text-sky-400">მომავლის პროფესია</span>
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
            FuturePath AI გეხმარება შეისწავლო ციფრული პროფესიები, გაიგო მოთხოვნადი უნარები და
            ხელოვნური ინტელექტის დახმარებით შექმნა შენი პერსონალური სასწავლო Roadmap.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Link
              to="/ai-navigator"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-sky-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-sky-500/25 transition hover:bg-sky-400"
            >
              <Sparkles className="h-4 w-4" />
              შექმენი AI Roadmap
            </Link>
            <a
              href="#catalog"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-800/60 px-5 py-3 text-sm font-semibold text-slate-200 transition hover:bg-slate-800"
            >
              პროფესიების კატალოგი
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      {/* Catalog */}
      <section id="catalog" className="mt-12">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="text-2xl font-bold text-white">ციფრული პროფესიების კატალოგი</h2>
            <p className="mt-1 text-sm text-slate-400">
              აირჩიე მიმართულება და ნახე მოთხოვნადი უნარები და ინსტრუმენტები
            </p>
          </div>

          <div className="relative w-full md:w-72">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="მოძებნე პროფესია ან უნარი..."
              className="w-full rounded-xl border border-slate-700 bg-slate-900 py-2.5 pl-9 pr-4 text-sm text-white placeholder-slate-500 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20"
            />
          </div>
        </div>

        {/* Category Pills */}
        <div className="mt-5 flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                category === cat
                  ? 'bg-sky-500 text-white shadow-sm shadow-sky-500/30'
                  : 'border border-slate-800 bg-slate-900 text-slate-300 hover:border-slate-700 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="mt-6">
          {error && <ErrorBanner message={error} onClose={() => setError('')} />}

          {loading ? (
            <LoadingState message="პროფესიები იტვირთება..." />
          ) : professions.length === 0 ? (
            <EmptyState
              title="პროფესია ვერ მოიძებნა"
              description="სცადეთ სხვა საძიებო სიტყვა ან აირჩიეთ კატეგორია „ყველა“."
              action={
                <button
                  onClick={() => {
                    setSearch('');
                    setCategory('ყველა');
                  }}
                  className="rounded-lg bg-slate-800 px-4 py-2 text-xs font-medium text-white hover:bg-slate-700"
                >
                  ფილტრის გასუფთავება
                </button>
              }
            />
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {professions.map((prof) => {
                const Icon = iconMap[prof.icon] || Cpu;
                return (
                  <Link
                    key={prof._id || prof.slug}
                    to={`/professions/${prof.slug}`}
                    className="group flex flex-col rounded-2xl border border-slate-800 bg-slate-900/70 p-5 transition hover:-translate-y-1 hover:border-sky-500/50 hover:bg-slate-900"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-sky-500/15 text-sky-400">
                        <Icon className="h-5 w-5" />
                      </span>
                      <div className="flex items-center gap-2">
                        <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-medium text-emerald-300">
                          <TrendingUp className="h-3 w-3" />
                          {prof.demandLevel}
                        </span>
                        <button
                          type="button"
                          onClick={(e) => toggleFavorite(e, prof)}
                          title="ფავორიტებში დამატება"
                          className={`rounded-full border p-1.5 transition ${
                            favorites.some((f) => f.slug === prof.slug)
                              ? 'border-rose-500/50 bg-rose-500/15 text-rose-400'
                              : 'border-slate-700 bg-slate-800/70 text-slate-400 hover:text-rose-300'
                          }`}
                        >
                          <Heart
                            className="h-3.5 w-3.5"
                            fill={favorites.some((f) => f.slug === prof.slug) ? 'currentColor' : 'none'}
                          />
                        </button>
                      </div>
                    </div>

                    <p className="mt-4 text-xs font-medium text-sky-400">{prof.category}</p>
                    <h3 className="mt-1 text-lg font-bold text-white transition group-hover:text-sky-300">
                      {prof.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-sm text-slate-400">
                      {prof.shortDescription}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {(prof.skills || []).slice(0, 3).map((skill) => (
                        <span
                          key={skill}
                          className="rounded-md bg-slate-800 px-2 py-0.5 text-[11px] text-slate-300"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>

                    <div className="mt-auto flex items-center justify-between border-t border-slate-800/80 pt-4 text-xs font-medium">
                      <span className="text-slate-300">{prof.salaryRange}</span>
                      <span className="inline-flex items-center gap-1 text-sky-400 group-hover:translate-x-0.5 transition">
                        დეტალურად
                        <ArrowRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
