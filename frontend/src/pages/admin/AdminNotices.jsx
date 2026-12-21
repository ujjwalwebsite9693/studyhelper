import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { adminApi } from '../../api/axios';
import Loader from '../../components/Loader';
import { BRANCHES, SEMESTERS } from '../../constants/contentTypes';

export default function AdminNotices() {
  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [title, setTitle] = useState('');
  const [message, setMessage] = useState('');
  const [important, setImportant] = useState(false);
  const [pinned, setPinned] = useState(false);
  const [ticker, setTicker] = useState(false);
  const [targetBranch, setTargetBranch] = useState('ALL');
  const [targetSemester, setTargetSemester] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('newest');
  const [page, setPage] = useState(1);

  function load() {
    setLoading(true);
    adminApi.get('/notice/admin').then((res) => setNotices(res.data)).finally(() => setLoading(false));
  }
  useEffect(load, []);

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    try {
      await adminApi.post('/notice', { title, message, important, pinned, targetBranch, targetSemester, ticker });
      toast.success('Notice sent');
      setTitle(''); setMessage(''); setImportant(false); setPinned(false); setTicker(false); setTargetBranch('ALL'); setTargetSemester(0);
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not send notice');
    } finally {
      setSubmitting(false);
    }
  }

  async function handleDelete(id) {
    if (!confirm('Delete this notice?')) return;
    await adminApi.delete(`/notice/${id}`);
    load();
  }

  async function toggleTicker(id) {
    try {
      const res = await adminApi.post(`/notice/${id}/ticker`);
      toast.success(res.data.ticker ? 'Added to landing ticker' : 'Removed from landing ticker');
      setNotices((prev) => prev.map((n) => (n._id === id ? { ...n, ticker: res.data.ticker } : n)));
    } catch {
      toast.error('Could not update. Please try again.');
    }
  }

  return (
    <div>
      <h1 className="font-display text-2xl font-bold">Notices</h1>

      <form onSubmit={handleSubmit} className="glass rounded-2xl p-6 mt-6 space-y-4">
        <input
          required placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)}
          className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-brand-400"
        />
        <textarea
          required placeholder="Message" value={message} onChange={(e) => setMessage(e.target.value)} rows={3}
          className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-brand-400"
        />

        <div className="grid sm:grid-cols-2 gap-4">
          <label className="block">
            <span className="text-xs text-slate-600 mb-1 block">Send to branch</span>
            <select value={targetBranch} onChange={(e) => setTargetBranch(e.target.value)} className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-brand-400">
              <option value="ALL">Everyone</option>
              {BRANCHES.map((b) => <option key={b} value={b}>{b} only</option>)}
            </select>
          </label>
          <label className="block">
            <span className="text-xs text-slate-600 mb-1 block">Send to semester</span>
            <select value={targetSemester} onChange={(e) => setTargetSemester(Number(e.target.value))} className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-brand-400">
              <option value={0}>Every semester</option>
              {SEMESTERS.map((s) => <option key={s} value={s}>Semester {s} only</option>)}
            </select>
          </label>
        </div>

        <div className="flex gap-6">
          <label className="flex items-center gap-2 text-sm text-slate-600">
            <input type="checkbox" checked={important} onChange={(e) => setImportant(e.target.checked)} />
            Mark as important
          </label>
          <label className="flex items-center gap-2 text-sm text-slate-600">
            <input type="checkbox" checked={pinned} onChange={(e) => setPinned(e.target.checked)} />
            Pin to top
          </label>
          <label className="flex items-center gap-2 text-sm text-slate-600">
            <input type="checkbox" checked={ticker} onChange={(e) => setTicker(e.target.checked)} />
            Show on landing page ticker
          </label>
        </div>

        <button type="submit" disabled={submitting} className="btn-primary rounded-lg px-5 py-2.5 font-medium hover:opacity-90 transition disabled:opacity-50">
          {submitting ? 'Sending…' : 'Send notice'}
        </button>
      </form>

      <div className="flex items-center justify-between mt-8 mb-3 gap-3 flex-wrap">
        <h2 className="font-semibold text-slate-900">Sent notices ({notices.length})</h2>
        <div className="flex flex-wrap gap-2">
          <input
            placeholder="Search notices…"
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1); }}
            className="bg-white border border-slate-200 rounded-lg px-3 py-1.5 text-xs text-slate-900 outline-none focus:border-brand-600 w-44"
          />
          <select
            value={sortBy}
            onChange={(e) => { setSortBy(e.target.value); setPage(1); }}
            className="bg-white border border-slate-200 rounded-lg px-3 py-1.5 text-xs font-medium text-slate-800 outline-none focus:border-brand-600"
          >
            <option value="newest">Sort: Newest</option>
            <option value="oldest">Sort: Oldest</option>
            <option value="title">Sort: Title A–Z</option>
          </select>
        </div>
      </div>
      {loading ? <Loader /> : (() => {
        const filtered = notices
          .filter((n) => [n.title, n.message].join(' ').toLowerCase().includes(search.toLowerCase()))
          .sort((a, b) => {
            if (sortBy === 'oldest') return new Date(a.createdAt || 0) - new Date(b.createdAt || 0);
            if (sortBy === 'title') return (a.title || '').localeCompare(b.title || '');
            return new Date(b.createdAt || 0) - new Date(a.createdAt || 0);
          });
        const PER_PAGE = 5;
        const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
        const safePage = Math.min(page, totalPages);
        const paged = filtered.slice((safePage - 1) * PER_PAGE, safePage * PER_PAGE);

        return (
          <>
            <div className="space-y-2">
              {paged.map((n) => (
                <div key={n._id} className={`glass rounded-lg p-3 border-l-4 ${n.important ? 'border-l-amber-400' : 'border-l-brand-500'} flex items-start justify-between gap-3`}>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      {n.pinned && <span className="text-xs">📌</span>}
                      {n.ticker && <span className="text-xs">📢</span>}
                      <p className="text-sm font-medium text-slate-900">{n.title}</p>
                    </div>
                    <p className="text-xs text-slate-500 mt-1">{n.message}</p>
                    <p className="text-xs text-slate-600 mt-1">
                      {n.targetBranch === 'ALL' ? 'Everyone' : n.targetBranch} · {n.targetSemester === 0 ? 'all semesters' : `sem ${n.targetSemester}`} · {new Date(n.createdAt).toLocaleString()}
                    </p>
                  </div>
                  <div className="flex gap-2 shrink-0">
                    <button onClick={() => toggleTicker(n._id)} className="text-xs px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-blue-50">
                      {n.ticker ? 'Remove from ticker' : 'Add to ticker'}
                    </button>
                    <button onClick={() => handleDelete(n._id)} className="text-xs px-3 py-1.5 rounded-lg border border-red-200 bg-red-50 text-red-600 hover:bg-red-100">Delete</button>
                  </div>
                </div>
              ))}
              {filtered.length === 0 && <p className="text-slate-600 text-sm">No notices found.</p>}
            </div>

            {totalPages > 1 && (
              <div className="flex items-center justify-between glass rounded-xl p-3 mt-4">
                <button
                  type="button"
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={safePage === 1}
                  className="text-xs px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-slate-700 disabled:opacity-40 hover:bg-blue-50 transition"
                >
                  ← Previous
                </button>
                <span className="text-xs font-medium text-slate-600">
                  Page {safePage} of {totalPages}
                </span>
                <button
                  type="button"
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  disabled={safePage === totalPages}
                  className="text-xs px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-slate-700 disabled:opacity-40 hover:bg-blue-50 transition"
                >
                  Next →
                </button>
              </div>
            )}
          </>
        );
      })()}
    </div>
  );
}
