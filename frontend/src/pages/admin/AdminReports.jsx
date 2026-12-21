import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { adminApi } from '../../api/axios';
import Loader from '../../components/Loader';

export default function AdminReports() {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);

  function load() {
    setLoading(true);
    adminApi.get('/reports').then((res) => setReports(res.data)).finally(() => setLoading(false));
  }
  useEffect(load, []);

  async function resolve(id) {
    try {
      await adminApi.put(`/reports/${id}/resolve`);
      toast.success('Marked resolved');
      load();
    } catch {
      toast.error('Could not update');
    }
  }

  return (
    <div>
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <div>
          <h1 className="font-display text-2xl font-bold text-slate-900">Reported Files</h1>
          <p className="text-slate-500 text-sm mt-1">Broken or incorrect files flagged by students.</p>
        </div>
        <input
          placeholder="Search file, reason, student…"
          value={search}
          onChange={(e) => { setSearch(e.target.value); setPage(1); }}
          className="bg-white border border-slate-200 rounded-xl px-3.5 py-2 text-sm text-slate-900 outline-none focus:border-brand-600 w-60"
        />
      </div>

      {loading ? <Loader /> : (() => {
        const filtered = reports.filter((r) =>
          [r.content?.title, r.reason, r.student?.name, r.studentName]
            .join(' ')
            .toLowerCase()
            .includes(search.toLowerCase())
        );
        const PER_PAGE = 6;
        const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
        const safePage = Math.min(page, totalPages);
        const paged = filtered.slice((safePage - 1) * PER_PAGE, safePage * PER_PAGE);

        return (
          <>
            <div className="mt-6 space-y-2">
              {paged.map((r) => (
                <div key={r._id} className={`glass rounded-lg p-3 flex items-start justify-between gap-3 ${r.status === 'resolved' ? 'opacity-60' : ''}`}>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-slate-900">{r.content?.title || 'Deleted item'}</p>
                    <p className="text-xs text-slate-500 mt-1">"{r.reason}"</p>
                    <p className="text-xs text-slate-600 mt-1">
                      Reported by <strong className="text-slate-800">{r.student?.name || r.studentName || 'Student'}</strong> · {new Date(r.createdAt).toLocaleString()} · {r.status}
                    </p>
                  </div>
                  {r.status === 'open' && (
                    <button onClick={() => resolve(r._id)} className="text-xs px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-blue-50 shrink-0">
                      Mark resolved
                    </button>
                  )}
                </div>
              ))}
              {filtered.length === 0 && <p className="text-slate-600 text-sm">No reports found.</p>}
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
