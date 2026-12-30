import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Sparkles, TrendingUp, Wrench, CheckCircle2, DollarSign } from 'lucide-react';
import api from '../api/api';
import { LoadingState, ErrorBanner } from '../components/StatusMessage';

export default function ProfessionDetailPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [profession, setProfession] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      setError('');
      try {
        const res = await api.get(`/professions/${slug}`);
        setProfession(res.data.data);
      } catch (err) {
        setError(err.response?.data?.message || 'პროფესიის დეტალების ჩატვირთვა ვერ მოხერხდა.');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [slug]);

  if (loading) return <LoadingState message="პროფესია იტვირთება..." />;

  if (error || !profession) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
        <ErrorBanner message={error || 'პროფესია ვერ მოიძებნა.'} />
        <Link
          to="/"
          className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-sky-400 hover:text-sky-300"
        >
          <ArrowLeft className="h-4 w-4" />
          უკან კატალოგში
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-12">
      <Link
        to="/"
        className="inline-flex items-center gap-1.5 text-sm text-slate-400 transition hover:text-white"
      >
        <ArrowLeft className="h-4 w-4" />
        უკან კატალოგში
      </Link>

      <div className="mt-6 rounded-3xl border border-slate-800 bg-slate-900/80 p-6 sm:p-10">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-sky-500/15 px-3 py-1 text-xs font-semibold text-sky-300">
            {profession.category}
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
            <TrendingUp className="h-3.5 w-3.5" />
            მოთხოვნა: {profession.demandLevel}
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-slate-800 px-3 py-1 text-xs font-medium text-slate-200">
            <DollarSign className="h-3.5 w-3.5 text-sky-400" />
            {profession.salaryRange}
          </span>
        </div>

        <h1 className="mt-4 text-3xl font-extrabold text-white sm:text-4xl">{profession.title}</h1>
        <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
          {profession.description}
        </p>

        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-5">
            <h2 className="flex items-center gap-2 text-base font-bold text-white">
              <CheckCircle2 className="h-4 w-4 text-sky-400" />
              მოთხოვნადი უნარები
            </h2>
            <ul className="mt-3 space-y-2">
              {profession.skills?.map((skill) => (
                <li key={skill} className="text-sm text-slate-300">
                  • {skill}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-5">
            <h2 className="flex items-center gap-2 text-base font-bold text-white">
              <Wrench className="h-4 w-4 text-indigo-400" />
              პოპულარული ინსტრუმენტები
            </h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {profession.tools?.map((tool) => (
                <span
                  key={tool}
                  className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-1 text-xs font-medium text-slate-200"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-6 rounded-2xl border border-sky-500/25 bg-sky-500/10 p-5">
          <h3 className="text-sm font-bold text-sky-300">მომავლის პერსპექტივა</h3>
          <p className="mt-1.5 text-sm text-slate-200">{profession.futureOutlook}</p>
        </div>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <button
            onClick={() =>
              navigate('/ai-navigator', { state: { targetProfession: profession.title } })
            }
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-sky-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-sky-500/25 transition hover:bg-sky-400"
          >
            <Sparkles className="h-4 w-4" />
            შექმენი AI Roadmap ამ პროფესიისთვის
          </button>
        </div>
      </div>
    </div>
  );
}
