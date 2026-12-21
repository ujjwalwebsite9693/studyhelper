import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { studentApi } from '../api/axios';
import Navbar from '../components/Navbar';
import Loader from '../components/Loader';

export default function Notices() {
  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    studentApi.get('/notice').then((res) => setNotices(res.data)).finally(() => setLoading(false));
    studentApi.put('/notice/mark-seen').catch(() => {});
  }, []);

  return (
    <div className="flex-1">
      <Navbar />
      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-4 space-y-6">
        <div className="rounded-3xl bg-gradient-to-r from-blue-700 via-blue-800 to-indigo-900 text-white p-6 sm:p-8 shadow-lg flex items-center justify-between flex-wrap gap-4">
          <div>
            <span className="inline-block text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-white/15 border border-white/20 text-blue-50 mb-2">
              Official Updates
            </span>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-white">🔔 Notices &amp; Alerts</h1>
            <p className="text-blue-100/90 text-sm mt-1">Stay updated with exam dates, routines, and important announcements.</p>
          </div>
          <div className="bg-white/15 backdrop-blur-sm border border-white/20 rounded-2xl px-4 py-2.5 text-center">
            <div className="text-xs text-blue-100">Total</div>
            <div className="text-xl font-bold text-white">{notices.length}</div>
          </div>
        </div>

        {loading ? <Loader /> : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {notices.length === 0 && <p className="text-slate-600 text-sm">No notices yet.</p>}
            {notices.map((n) => (
              <div
                key={n._id}
                className={`glass rounded-xl p-4 border-l-4 ${n.important ? 'border-l-amber-400' : 'border-l-brand-500'}`}
              >
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <div className="flex items-center gap-2">
                    {n.pinned && <span className="text-xs">📌</span>}
                    <h4 className="font-semibold text-sm">{n.title}</h4>
                  </div>
                  <span className="text-xs text-slate-600">{new Date(n.createdAt).toLocaleDateString()}</span>
                </div>
                <p className="text-sm text-slate-600 mt-1">{n.message}</p>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
