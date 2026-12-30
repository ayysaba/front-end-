import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Trash2, Edit3, X, Sparkles, CheckCircle2, Clock, Circle } from 'lucide-react';
import api from '../api/api';
import { LoadingState, ErrorBanner, SuccessBanner, EmptyState } from '../components/StatusMessage';

const STATUSES = ['ყველა', 'დაგეგმილი', 'პროცესში', 'დასრულებული'];

const initialForm = {
  title: '',
  profession: '',
  description: '',
  category: 'ტექნიკური უნარი',
  status: 'დაგეგმილი',
  priority: 'საშუალო',
};

export default function RoadmapPage() {
  const [items, setItems] = useState([]);
  const [filterStatus, setFilterStatus] = useState('ყველა');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(initialForm);
  const [submitting, setSubmitting] = useState(false);

  const fetchItems = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await api.get('/roadmap');
      setItems(res.data?.data || []);
    } catch (err) {
      setError(err.response?.data?.message || 'Roadmap-ის ჩატვირთვა ვერ მოხერხდა.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchItems();
  }, []);

  const openCreate = () => {
    setEditingId(null);
    setForm(initialForm);
    setShowForm(true);
    setError('');
  };

  const openEdit = (item) => {
    setEditingId(item._id);
    setForm({
      title: item.title,
      profession: item.profession,
      description: item.description || '',
      category: item.category || 'ტექნიკური უნარი',
      status: item.status,
      priority: item.priority,
    });
    setShowForm(true);
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (form.title.trim().length < 3) {
      setError('სათაური უნდა შედგებოდეს მინიმუმ 3 სიმბოლოსგან.');
      return;
    }
    if (!form.profession.trim()) {
      setError('გთხოვთ მიუთითოთ პროფესია.');
      return;
    }

    setSubmitting(true);
    try {
      if (editingId) {
        const res = await api.put(`/roadmap/${editingId}`, form);
        setItems((prev) => prev.map((it) => (it._id === editingId ? res.data.data : it)));
        setSuccess('ნაბიჯი წარმატებით განახლდა!');
      } else {
        const res = await api.post('/roadmap', form);
        setItems((prev) => [res.data.data, ...prev]);
        setSuccess('ახალი ნაბიჯი წარმატებით დაემატა!');
      }
      setShowForm(false);
      setEditingId(null);
      setForm(initialForm);
    } catch (err) {
      setError(err.response?.data?.message || 'ოპერაცია ვერ შესრულდა.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleQuickStatus = async (item, newStatus) => {
    try {
      const res = await api.put(`/roadmap/${item._id}`, { status: newStatus });
      setItems((prev) => prev.map((it) => (it._id === item._id ? res.data.data : it)));
    } catch (err) {
      setError(err.response?.data?.message || 'სტატუსის განახლება ვერ მოხერხდა.');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('დარწმუნებული ხარ, რომ გინდა ამ ნაბიჯის წაშლა?')) return;
    try {
      await api.delete(`/roadmap/${id}`);
      setItems((prev) => prev.filter((it) => it._id !== id));
      setSuccess('ნაბიჯი წაიშალა.');
    } catch (err) {
      setError(err.response?.data?.message || 'წაშლა ვერ მოხერხდა.');
    }
  };

  const filtered =
    filterStatus === 'ყველა' ? items : items.filter((it) => it.status === filterStatus);

  const completedCount = items.filter((it) => it.status === 'დასრულებული').length;
  const progress = items.length ? Math.round((completedCount / items.length) * 100) : 0;

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-12">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-3xl font-extrabold text-white">ჩემი Roadmap</h1>
          <p className="mt-1 text-sm text-slate-400">
            მართე შენი სასწავლო მიზნები და აკონტროლე პროგრესი
          </p>
        </div>
        <div className="flex gap-2">
          <Link
            to="/ai-navigator"
            className="inline-flex items-center gap-1.5 rounded-xl border border-sky-500/40 bg-sky-500/10 px-4 py-2.5 text-sm font-semibold text-sky-300 transition hover:bg-sky-500/20"
          >
            <Sparkles className="h-4 w-4" />
            AI გენერატორი
          </Link>
          <button
            onClick={openCreate}
            className="inline-flex items-center gap-1.5 rounded-xl bg-sky-500 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-sky-400"
          >
            <Plus className="h-4 w-4" />
            დამატება
          </button>
        </div>
      </div>

      {/* Progress Card */}
      <div className="mt-6 rounded-2xl border border-slate-800 bg-slate-900/70 p-5">
        <div className="flex items-center justify-between text-sm">
          <span className="font-medium text-slate-300">
            საერთო პროგრესი ({completedCount}/{items.length} დასრულებული)
          </span>
          <span className="font-bold text-sky-400">{progress}%</span>
        </div>
        <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-slate-800">
          <div
            className="h-full rounded-full bg-gradient-to-r from-sky-500 to-emerald-400 transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <div className="mt-5 space-y-3">
        <ErrorBanner message={error} onClose={() => setError('')} />
        <SuccessBanner message={success} onClose={() => setSuccess('')} />
      </div>

      {/* Filter Tabs */}
      <div className="mt-6 flex flex-wrap gap-2">
        {STATUSES.map((st) => (
          <button
            key={st}
            onClick={() => setFilterStatus(st)}
            className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
              filterStatus === st
                ? 'bg-sky-500 text-white'
                : 'border border-slate-800 bg-slate-900 text-slate-300 hover:text-white'
            }`}
          >
            {st}
          </button>
        ))}
      </div>

      {/* Items List */}
      <div className="mt-6">
        {loading ? (
          <LoadingState message="შენი Roadmap იტვირთება..." />
        ) : filtered.length === 0 ? (
          <EmptyState
            title="Roadmap ცარიელია"
            description="დაამატე პირველი ნაბიჯი ხელით ან სთხოვე AI ნავიგატორს გეგმის შედგენა."
            action={
              <button
                onClick={openCreate}
                className="rounded-xl bg-sky-500 px-4 py-2 text-xs font-semibold text-white hover:bg-sky-400"
              >
                + ნაბიჯის დამატება
              </button>
            }
          />
        ) : (
          <div className="space-y-3">
            {filtered.map((item) => (
              <div
                key={item._id}
                className="rounded-2xl border border-slate-800 bg-slate-900/75 p-5 transition hover:border-slate-700"
              >
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      {item.status === 'დასრულებული' ? (
                        <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                      ) : item.status === 'პროცესში' ? (
                        <Clock className="h-4 w-4 text-amber-400" />
                      ) : (
                        <Circle className="h-4 w-4 text-slate-500" />
                      )}
                      <h3
                        className={`font-bold ${
                          item.status === 'დასრულებული'
                            ? 'text-slate-400 line-through'
                            : 'text-white'
                        }`}
                      >
                        {item.title}
                      </h3>
                      {item.source === 'ai' && (
                        <span className="inline-flex items-center gap-1 rounded-md bg-sky-500/15 px-2 py-0.5 text-[10px] font-semibold text-sky-300">
                          <Sparkles className="h-3 w-3" />
                          AI
                        </span>
                      )}
                    </div>
                    <p className="text-xs font-medium text-sky-400">{item.profession}</p>
                    {item.description && (
                      <p className="text-sm text-slate-400">{item.description}</p>
                    )}
                    <div className="flex flex-wrap gap-2 pt-1 text-[11px] text-slate-300">
                      <span className="rounded bg-slate-800 px-2 py-0.5">{item.category}</span>
                      <span className="rounded bg-slate-800 px-2 py-0.5">
                        პრიორიტეტი: {item.priority}
                      </span>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-2">
                    <select
                      value={item.status}
                      onChange={(e) => handleQuickStatus(item, e.target.value)}
                      className="rounded-lg border border-slate-700 bg-slate-950 px-2.5 py-1.5 text-xs text-slate-200 outline-none focus:border-sky-500"
                    >
                      <option value="დაგეგმილი">დაგეგმილი</option>
                      <option value="პროცესში">პროცესში</option>
                      <option value="დასრულებული">დასრულებული</option>
                    </select>
                    <button
                      onClick={() => openEdit(item)}
                      className="rounded-lg border border-slate-700 p-1.5 text-slate-300 hover:bg-slate-800 hover:text-white"
                      title="რედაქტირება"
                    >
                      <Edit3 className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(item._id)}
                      className="rounded-lg border border-slate-700 p-1.5 text-rose-400 hover:bg-rose-500/10"
                      title="წაშლა"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Modal Form */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
          <div className="w-full max-w-lg rounded-3xl border border-slate-800 bg-slate-900 p-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-white">
                {editingId ? 'ნაბიჯის რედაქტირება' : 'ახალი ნაბიჯის დამატება'}
              </h2>
              <button
                onClick={() => setShowForm(false)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-800 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-300">სათაური *</label>
                <input
                  type="text"
                  required
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  placeholder="მაგ: React Hooks-ის შესწავლა"
                  className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white outline-none focus:border-sky-500"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-slate-300">პროფესია *</label>
                <input
                  type="text"
                  required
                  value={form.profession}
                  onChange={(e) => setForm({ ...form, profession: e.target.value })}
                  placeholder="მაგ: Full Stack Developer"
                  className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white outline-none focus:border-sky-500"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-slate-300">აღწერა</label>
                <textarea
                  rows={3}
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  placeholder="მოკლე შენიშვნა ან მიზანი..."
                  className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white outline-none focus:border-sky-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-300">სტატუსი</label>
                  <select
                    value={form.status}
                    onChange={(e) => setForm({ ...form, status: e.target.value })}
                    className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2.5 text-sm text-white outline-none focus:border-sky-500"
                  >
                    <option value="დაგეგმილი">დაგეგმილი</option>
                    <option value="პროცესში">პროცესში</option>
                    <option value="დასრულებული">დასრულებული</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-300">პრიორიტეტი</label>
                  <select
                    value={form.priority}
                    onChange={(e) => setForm({ ...form, priority: e.target.value })}
                    className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2.5 text-sm text-white outline-none focus:border-sky-500"
                  >
                    <option value="დაბალი">დაბალი</option>
                    <option value="საშუალო">საშუალო</option>
                    <option value="მაღალი">მაღალი</option>
                  </select>
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="rounded-xl border border-slate-700 px-4 py-2 text-sm text-slate-300 hover:bg-slate-800"
                >
                  გაუქმება
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="rounded-xl bg-sky-500 px-5 py-2 text-sm font-semibold text-white hover:bg-sky-400 disabled:opacity-60"
                >
                  {submitting ? 'ინახება...' : editingId ? 'განახლება' : 'შენახვა'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
