import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { studentApi } from '../api/axios';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import NoticeBanner from '../components/NoticeBanner';
import { CONTENT_TYPES } from '../constants/contentTypes';

export default function Dashboard() {
  const { student } = useAuth();
  const [counts, setCounts] = useState({});
  const [progress, setProgress] = useState({});
  const [pinned, setPinned] = useState([]);
  const [routine, setRoutine] = useState(null);
  const [search, setSearch] = useState('');
  const [searchResults, setSearchResults] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!student) return;
    studentApi
      .get('/content', { params: { branch: student.branch, semester: student.semester } })
      .then((res) => {
        const tally = {};
        res.data.forEach((item) => { tally[item.type] = (tally[item.type] || 0) + 1; });
        setCounts(tally);
      })
      .catch(() => {});
    studentApi.get('/content/progress').then((res) => setProgress(res.data)).catch(() => {});
    studentApi.get('/content/pinned').then((res) => setPinned(res.data)).catch(() => {});
    studentApi
      .get('/content', { params: { branch: student.branch, semester: student.semester, type: 'routine', sort: 'newest' } })
      .then((res) => setRoutine(res.data[0] || null))
      .catch(() => {});
  }, [student]);

  useEffect(() => {
    if (!student || !search.trim()) { setSearchResults(null); return; }
    const debounce = setTimeout(() => {
      studentApi
        .get('/content', { params: { branch: student.branch, semester: student.semester, search } })
        .then((res) => setSearchResults(res.data));
    }, 300);
    return () => clearTimeout(debounce);
  }, [student, search]);

  const totalItems = Object.values(counts).reduce((a, b) => a + b, 0);
  const recentDownloads = student?.recentDownloads?.slice(0, 5) || [];

  async function handleRoutineDownload() {
    if (!routine) return;
    try {
      const res = await studentApi.post(`/content/${routine._id}/download`);
      window.open(res.data.url, '_blank', 'noopener,noreferrer');
    } catch {
      toast.error('Could not open the routine. Please try again.');
    }
  }

  return (
    <div className="flex-1">
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
        {/* Fresh Royal Blue Welcome Banner */}
        <div className="rounded-3xl bg-gradient-to-r from-blue-700 via-blue-800 to-indigo-900 text-white p-6 sm:p-8 shadow-lg flex items-center justify-between flex-wrap gap-4">
          <div>
            <span className="inline-block text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-white/15 border border-white/20 text-blue-50 mb-2">
              {student?.branch} · Semester {student?.semester}
            </span>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
              Hey, {student?.name?.split(' ')[0]} 👋
            </h1>
            <p className="text-blue-100/90 text-sm mt-1">
              All your notes, syllabus, and results are ready here.
            </p>
          </div>
          {student?.loginStreak > 1 && (
            <div className="bg-white/15 backdrop-blur-sm border border-white/20 rounded-2xl px-4 py-3 flex items-center gap-3">
              <span className="text-2xl">🔥</span>
              <div>
                <p className="text-sm font-bold text-white leading-none">{student.loginStreak} day streak</p>
                <p className="text-xs text-blue-100 mt-1">Keep going!</p>
              </div>
            </div>
          )}
        </div>

        <div className="relative">
          <input
            value={search} onChange={(e) => setSearch(e.target.value)}
            placeholder="Search everything for your semester — e.g. 'DBMS notes', 'unit 3 pyq'…"
            className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-brand-400"
          />
          {searchResults !== null && (
            <div className="absolute z-30 mt-2 w-full glass rounded-xl p-2 max-h-80 overflow-y-auto">
              {searchResults.length === 0 && <p className="text-slate-600 text-sm px-3 py-2">No matches found.</p>}
              {searchResults.map((item) => (
                <button
                  key={item._id}
                  onClick={() => navigate(`/section/${item.type}`)}
                  className="w-full text-left px-3 py-2 rounded-lg hover:bg-white flex items-center justify-between gap-2"
                >
                  <span className="text-sm truncate">{item.title}</span>
                  <span className="text-xs text-slate-600 shrink-0">{CONTENT_TYPES.find((t) => t.key === item.type)?.label}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
          <StatCard label="Resources available" value={totalItems} />
          <StatCard label="Your branch" value={student?.branch} />
          <StatCard label="Your semester" value={student?.semester} />
          <Link to="/result" className="glass rounded-xl p-4 flex flex-col justify-between hover:border-brand-500/40 transition">
            <span className="text-xs text-slate-500">Result</span>
            <span className="font-semibold text-brand-700 mt-2">Download →</span>
          </Link>
          <button
            onClick={handleRoutineDownload}
            disabled={!routine}
            className="glass rounded-xl p-4 flex flex-col justify-between hover:border-brand-500/40 transition text-left disabled:opacity-50"
          >
            <span className="text-xs text-slate-500">Class Routine</span>
            <span className="font-semibold text-brand-700 mt-2">{routine ? 'Download →' : 'Not uploaded yet'}</span>
          </button>
        </div>

        {pinned.length > 0 && (
          <div>
            <h2 className="font-display font-semibold text-lg mb-3 flex items-center gap-2">📌 Must read</h2>
            <div className="grid sm:grid-cols-2 gap-3">
              {pinned.map((item) => (
                <Link key={item._id} to={`/section/${item.type}`} className="glass rounded-xl p-4 border-l-4 border-l-amber-400 hover:bg-white transition">
                  <p className="text-sm font-medium truncate">{item.title}</p>
                  <p className="text-xs text-slate-600 mt-1">{CONTENT_TYPES.find((t) => t.key === item.type)?.label}</p>
                </Link>
              ))}
            </div>
          </div>
        )}

        <NoticeBanner />

        {recentDownloads.length > 0 && (
          <div>
            <h2 className="font-display font-semibold text-lg mb-3">Recently downloaded</h2>
            <div className="glass rounded-xl divide-y divide-white/5">
              {recentDownloads.map((d, i) => (
                <div key={i} className="px-4 py-3 flex items-center justify-between text-sm">
                  <span className="truncate">{d.title}</span>
                  <span className="text-slate-600 text-xs shrink-0 ml-3">{new Date(d.downloadedAt).toLocaleDateString()}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        <div>
          <h2 className="font-display font-semibold text-lg mb-3">Browse by category</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {CONTENT_TYPES.map((t) => {
              const p = progress[t.key];
              return (
                <Link
                  key={t.key}
                  to={`/section/${t.key}`}
                  className="glass rounded-xl p-4 hover:border-brand-500/40 transition flex flex-col gap-2"
                >
                  <span className="text-2xl">{t.icon}</span>
                  <span className="text-sm font-medium">{t.label}</span>
                  <span className="text-xs text-slate-600">{counts[t.key] || 0} available</span>
                  {p && p.total > 0 && (
                    <div className="h-1 rounded-full bg-blue-50/80 overflow-hidden mt-1">
                      <div className="h-full btn-primary rounded-full" style={{ width: `${Math.min(100, (p.completed / p.total) * 100)}%` }} />
                    </div>
                  )}
                </Link>
              );
            })}
          </div>
        </div>
      </main>
    </div>
  );
}

function StatCard({ label, value }) {
  return (
    <div className="glass rounded-xl p-4">
      <span className="text-xs text-slate-500">{label}</span>
      <p className="font-display text-2xl font-bold mt-1">{value ?? '—'}</p>
    </div>
  );
}
