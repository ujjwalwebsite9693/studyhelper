import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { adminApi } from '../../api/axios';
import Loader from '../../components/Loader';

export default function AdminLogs() {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('newest');
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState(new Set());

  function load() {
    setLoading(true);
    adminApi
      .get('/admin/logs?limit=200')
      .then((res) => setLogs(res.data))
      .finally(() => setLoading(false));
  }
  useEffect(load, []);

  function toggleSelect(id) {
    setSelected((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  }

  async function handleDelete(id) {
    try {
      await adminApi.delete(`/admin/logs/${id}`);
      toast.success('Log deleted');
      setSelected((prev) => {
        const next = new Set(prev);
        next.delete(id);
        return next;
      });
      load();
    } catch {
      toast.error('Could not delete log');
    }
  }

  async function handleBulkDelete(all = false) {
    const msg = all
      ? 'Clear ALL activity logs permanently?'
      : `Delete ${selected.size} selected log(s)?`;
    if (!window.confirm(msg)) return;
    try {
      await adminApi.post('/admin/logs/bulk-delete', {
        ids: all ? [] : Array.from(selected),
        all,
      });
      toast.success(all ? 'All logs cleared' : 'Selected logs deleted');
      setSelected(new Set());
      load();
    } catch (err) {
      toast.error(err?.response?.data?.message || err?.message || 'Bulk delete failed');
    }
  }

  const filtered = logs
    .filter((l) =>
      [l.action, l.details].join(' ').toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) => {
      if (sortBy === 'oldest') return new Date(a.createdAt || 0) - new Date(b.createdAt || 0);
      if (sortBy === 'action') return (a.action || '').localeCompare(b.action || '');
      return new Date(b.createdAt || 0) - new Date(a.createdAt || 0);
    });

  const PER_PAGE = 10;
  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const safePage = Math.min(page, totalPages);
  const paged = filtered.slice((safePage - 1) * PER_PAGE, safePage * PER_PAGE);

  const allPagedSelected = paged.length > 0 && paged.every((l) => selected.has(l._id));

  function toggleAllPaged() {
    setSelected((prev) => {
      const next = new Set(prev);
      if (allPagedSelected) {
        paged.forEach((l) => next.delete(l._id));
      } else {
        paged.forEach((l) => next.add(l._id));
      }
      return next;
    });
  }

  return (
    <div>
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <div>
          <h1 className="font-display text-2xl font-bold text-slate-900">Activity Log ({filtered.length})</h1>
          <p className="text-slate-500 text-sm mt-1">Recent admin actions.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {selected.size > 0 && (
            <button
              type="button"
              onClick={() => handleBulkDelete(false)}
              className="text-xs px-3.5 py-2 rounded-xl bg-red-600 text-white font-semibold hover:bg-red-700 transition"
            >
              🗑️ Delete Selected ({selected.size})
            </button>
          )}
          {logs.length > 0 && (
            <button
              type="button"
              onClick={() => handleBulkDelete(true)}
              className="text-xs px-3.5 py-2 rounded-xl border border-red-200 bg-red-50 text-red-600 font-semibold hover:bg-red-100 transition"
            >
              Clear All
            </button>
          )}
        </div>
      </div>

      {/* Search & Sort Toolbar */}
      <div className="glass rounded-2xl p-3 mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        <input
          placeholder="Search action or details…"
          value={search}
          onChange={(e) => { setSearch(e.target.value); setPage(1); }}
          className="w-full bg-white border border-slate-200 rounded-xl px-3.5 py-2 text-sm text-slate-900 outline-none focus:border-brand-600"
        />
        <select
          value={sortBy}
          onChange={(e) => { setSortBy(e.target.value); setPage(1); }}
          className="w-full bg-white border border-slate-200 rounded-xl px-3.5 py-2 text-sm text-slate-900 outline-none focus:border-brand-600"
        >
          <option value="newest">Sort: Newest</option>
          <option value="oldest">Sort: Oldest</option>
          <option value="action">Sort: Action A–Z</option>
        </select>
      </div>

      {loading ? (
        <Loader />
      ) : (
        <>
          <div className="mt-4 glass rounded-2xl divide-y divide-slate-200/70 overflow-hidden">
            {paged.length > 0 && (
              <div className="px-4 py-2.5 bg-blue-50/60 flex items-center gap-3 text-xs font-semibold text-slate-600">
                <input type="checkbox" checked={allPagedSelected} onChange={toggleAllPaged} />
                <span>Select all on this page</span>
              </div>
            )}
            {paged.map((log) => (
              <div key={log._id} className="px-4 py-3 flex items-center justify-between gap-3 text-sm">
                <div className="flex items-center gap-3 min-w-0">
                  <input
                    type="checkbox"
                    checked={selected.has(log._id)}
                    onChange={() => toggleSelect(log._id)}
                  />
                  <div className="min-w-0">
                    <span className="font-mono text-xs font-semibold text-brand-700">{log.action}</span>
                    <span className="text-slate-700 ml-2 break-words">{log.details}</span>
                    <div className="text-[11px] text-slate-500 mt-0.5">
                      {new Date(log.createdAt).toLocaleString()}
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleDelete(log._id)}
                  className="text-xs px-2.5 py-1 rounded-lg border border-red-200 bg-red-50 text-red-600 hover:bg-red-100 shrink-0"
                >
                  Delete
                </button>
              </div>
            ))}
            {filtered.length === 0 && (
              <p className="text-slate-600 text-sm px-4 py-6 text-center">No activity logs found.</p>
            )}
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
      )}
    </div>
  );
}
