import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Sparkles, Loader2, BookmarkPlus, ArrowRight } from 'lucide-react';
import api from '../api/api';
import { ErrorBanner, SuccessBanner } from '../components/StatusMessage';

export default function AiNavigatorPage() {
  const location = useLocation();
  const navigate = useNavigate();

  const [targetProfession, setTargetProfession] = useState(
    location.state?.targetProfession || ''
  );
  const [interests, setInterests] = useState('');
  const [currentLevel, setCurrentLevel] = useState('დამწყები');
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [result, setResult] = useState(null);

  const handleGenerate = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!interests.trim() && !targetProfession.trim()) {
      setError('გთხოვთ მიუთითოთ თქვენი ინტერესები ან სასურველი პროფესია.');
      return;
    }

    setLoading(true);
    try {
      const res = await api.post('/ai/roadmap', {
        targetProfession: targetProfession.trim(),
        interests: interests.trim(),
        currentLevel,
      });
      setResult(res.data.data);
    } catch (err) {
      setError(
        err.response?.data?.message || 'AI Roadmap-ის გენერირება ვერ მოხერხდა. სცადეთ ხელახლა.'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleSaveToRoadmap = async () => {
    if (!result?.steps?.length) return;
    setSaving(true);
    setError('');
    setSuccess('');

    try {
      const payload = result.steps.map((step) => ({
        title: step.title,
        description: step.description,
        category: step.category,
        priority: step.priority,
        profession: result.recommendedProfession || targetProfession || 'ციფრული პროფესია',
      }));

      const res = await api.post('/roadmap/bulk', { items: payload });
      setSuccess(res.data.message || 'ყველა ნაბიჯი შეინახა!');
    } catch (err) {
      setError(err.response?.data?.message || 'შენახვა ვერ მოხერხდა.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-12">
      <div className="text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-500/30 bg-sky-500/10 px-3 py-1 text-xs font-semibold text-sky-300">
          <Sparkles className="h-3.5 w-3.5" />
          Google Gemini AI კარიერული მენტორი
        </span>
        <h1 className="mt-3 text-3xl font-extrabold text-white sm:text-4xl">
          AI Roadmap ნავიგატორი
        </h1>
        <p className="mx-auto mt-2 max-w-xl text-sm text-slate-400">
          მოგვიყევი შენს ინტერესებზე და ხელოვნური ინტელექტი წამებში შეგიდგენს მომავლის პროფესიის
          5-ნაბიჯიან სასწავლო გეგმას.
        </p>
      </div>

      <form
        onSubmit={handleGenerate}
        className="mt-8 space-y-5 rounded-3xl border border-slate-800 bg-slate-900/80 p-6 sm:p-8"
      >
        <ErrorBanner message={error} onClose={() => setError('')} />
        <SuccessBanner message={success} onClose={() => setSuccess('')} />

        <div>
          <label className="mb-1.5 block text-sm font-medium text-slate-200">
            სასურველი პროფესია (არასავალდებულო)
          </label>
          <input
            type="text"
            value={targetProfession}
            onChange={(e) => setTargetProfession(e.target.value)}
            placeholder="მაგ: Full Stack Developer, AI Engineer, Cybersecurity..."
            className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-2.5 text-sm text-white placeholder-slate-500 outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-medium text-slate-200">
            შენი ინტერესები და არსებული უნარები
          </label>
          <textarea
            rows={4}
            value={interests}
            onChange={(e) => setInterests(e.target.value)}
            placeholder="მაგ: მომწონს ვებგვერდების აწყობა, ხელოვნური ინტელექტი, დიზაინი და მონაცემებთან მუშაობა. ვიცი HTML/CSS..."
            className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-2.5 text-sm text-white placeholder-slate-500 outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-medium text-slate-200">
            მიმდინარე დონე
          </label>
          <select
            value={currentLevel}
            onChange={(e) => setCurrentLevel(e.target.value)}
            className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-2.5 text-sm text-white outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20"
          >
            <option value="დამწყები">დამწყები (ნულიდან ვიწყებ)</option>
            <option value="საბაზისო">საბაზისო (მაქვს მცირე გამოცდილება)</option>
            <option value="საშუალო">საშუალო (მინდა კარიერული ზრდა)</option>
          </select>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-sky-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-sky-500/25 transition hover:bg-sky-400 disabled:opacity-60"
        >
          {loading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Gemini AI ადგენს გეგმას...
            </>
          ) : (
            <>
              <Sparkles className="h-4 w-4" />
              გეგმის გენერირება
            </>
          )}
        </button>
      </form>

      {result && (
        <div className="mt-8 rounded-3xl border border-sky-500/30 bg-slate-900/90 p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-sky-400">
                რეკომენდებული პროფესია
              </p>
              <h2 className="mt-1 text-2xl font-bold text-white">
                {result.recommendedProfession}
              </h2>
              <p className="mt-2 text-sm text-slate-300">{result.summary}</p>
            </div>
            <button
              onClick={handleSaveToRoadmap}
              disabled={saving}
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-emerald-500 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-400 disabled:opacity-60"
            >
              {saving ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <BookmarkPlus className="h-4 w-4" />
              )}
              ყველას შენახვა
            </button>
          </div>

          <div className="mt-6 space-y-3">
            {result.steps?.map((step, index) => (
              <div
                key={index}
                className="flex gap-4 rounded-2xl border border-slate-800 bg-slate-950/70 p-4"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-sky-500/15 text-sm font-bold text-sky-400">
                  {index + 1}
                </span>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-semibold text-white">{step.title}</h3>
                    <span className="rounded-md bg-slate-800 px-2 py-0.5 text-[11px] text-slate-300">
                      {step.category}
                    </span>
                    <span className="rounded-md bg-sky-500/10 px-2 py-0.5 text-[11px] text-sky-300">
                      პრიორიტეტი: {step.priority}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-slate-400">{step.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 flex justify-end">
            <button
              onClick={() => navigate('/roadmap')}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-sky-400 hover:text-sky-300"
            >
              გადადი „ჩემს Roadmap“-ზე
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
