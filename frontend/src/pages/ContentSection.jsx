import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { studentApi } from '../api/axios';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import ContentCard from '../components/ContentCard';
import Loader from '../components/Loader';
import { CONTENT_TYPES, SUBJECT_FOLDERS } from '../constants/contentTypes';

export default function ContentSection() {
  const { type } = useParams();
  const { student } = useAuth();
  const [items, setItems] = useState([]);
  const [bookmarkIds, setBookmarkIds] = useState(new Set());
  const [progress, setProgress] = useState(null);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [subject, setSubject] = useState('');
  const [sort, setSort] = useState('newest');
  const [folderView, setFolderView] = useState(true);
  const [selectedFolder, setSelectedFolder] = useState(null);

  const meta = CONTENT_TYPES.find((t) => t.key === type);

  useEffect(() => {
    if (!student) return;
    studentApi.get('/content/bookmarks/mine').then((res) => setBookmarkIds(new Set(res.data.map((i) => i._id)))).catch(() => {});
    studentApi.get('/content/progress').then((res) => setProgress(res.data)).catch(() => {});
  }, [student]);

  useEffect(() => {
    if (!student) return;
    setLoading(true);
    const params = { branch: student.branch, semester: student.semester, type, sort };
    if (search) params.search = search;
    if (subject) params.subject = subject;
    const debounce = setTimeout(() => {
      studentApi.get('/content', { params }).then((res) => setItems(res.data)).finally(() => setLoading(false));
    }, 250);
    return () => clearTimeout(debounce);
  }, [student, type, search, subject, sort]);

  function handleCompleteChange(id, isCompleted) {
    if (progress?.[type]) {
      setProgress((prev) => ({
        ...prev,
        [type]: { ...prev[type], completed: prev[type].completed + (isCompleted ? 1 : -1) },
      }));
    }
  }

  const subjects = [...new Set(items.map((i) => i.subject).filter(Boolean))];
  const typeProgress = progress?.[type];

  return (
    <div className="flex-1">
      <Navbar />
      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-6">
        {/* Royal Blue Section Header */}
        <div className="rounded-3xl bg-gradient-to-r from-blue-700 via-blue-800 to-indigo-900 text-white p-6 sm:p-8 shadow-lg flex items-center justify-between flex-wrap gap-4 mb-6">
          <div>
            <Link to="/dashboard" className="text-xs font-semibold text-blue-200 hover:text-white transition">
              ← Back to Dashboard
            </Link>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold mt-2 flex items-center gap-2.5 text-white">
              <span>{meta?.icon || '📚'}</span>
              <span>{meta?.label || 'Study Material'}</span>
            </h1>
            <p className="text-blue-100/90 text-sm mt-1">
              {student?.branch} · Semester {student?.semester} — {items.length} {items.length === 1 ? 'file' : 'files'} available
            </p>
          </div>
          {progress?.[type] && (
            <div className="bg-white/15 backdrop-blur-sm border border-white/20 rounded-2xl px-4 py-3 text-right">
              <div className="text-xs text-blue-100">Completed</div>
              <div className="text-lg font-bold text-white">
                {progress[type].completed} / {progress[type].total}
              </div>
            </div>
          )}
        </div>

        <div className="glass rounded-2xl p-3 flex flex-wrap gap-2.5">
          <input
            value={search} onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by title or subject…"
            className="flex-1 min-w-[180px] bg-white border border-slate-200 rounded-xl px-3.5 py-2 text-sm text-slate-900 outline-none focus:border-brand-600"
          />
          {subjects.length > 0 && (
            <select value={subject} onChange={(e) => setSubject(e.target.value)} className="bg-white border border-slate-200 rounded-xl px-3.5 py-2 text-sm text-slate-900 outline-none focus:border-brand-600">
              <option value="">All subjects</option>
              {subjects.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          )}
          <select value={sort} onChange={(e) => setSort(e.target.value)} className="bg-white border border-slate-200 rounded-xl px-3.5 py-2 text-sm text-slate-900 outline-none focus:border-brand-600">
            <option value="newest">Newest first</option>
            <option value="oldest">Oldest first</option>
            <option value="popular">Most downloaded</option>
          </select>
          <button
            type="button"
            onClick={() => { setFolderView((v) => !v); setSelectedFolder(null); }}
            className={`text-xs font-semibold px-3.5 py-2 rounded-xl border transition ${
              folderView ? 'bg-brand-600 text-white border-brand-600' : 'bg-white text-slate-700 border-slate-200 hover:bg-blue-50'
            }`}
          >
            {folderView ? '📁 Subject Folders' : '📄 All Files'}
          </button>
        </div>

        <div className="mt-6">
          {loading && <Loader />}
          {!loading && items.length === 0 && (
            <div className="glass rounded-2xl p-8 text-center text-slate-500">
              Nothing found here for your semester{search ? ' matching your search' : ''}.
            </div>
          )}
          {!loading && items.length > 0 && (() => {
            const getFolderKey = (item) => {
              const rawSubj = (item.subject || '').trim();
              const rawTitle = (item.title || '').trim();
              const combined = `${rawSubj} ${rawTitle}`.toLowerCase();
              const matched = SUBJECT_FOLDERS.find((s) => {
                const nameLower = s.name.toLowerCase();
                return (
                  rawSubj === `${s.code} - ${s.name}` ||
                  combined.includes(s.code.toLowerCase()) ||
                  combined.includes(nameLower) ||
                  (s.code === '2600102B' && (combined.includes('applied physics') || combined.includes('physics'))) ||
                  (s.code === '2600101' && (combined.includes('basic engg') || combined.includes('basic engineering mathematics'))) ||
                  (s.code === '2618102' && combined.includes('web tech')) ||
                  (s.code === '2618101' && (combined.includes('c prog') || combined.includes('programming with c'))) ||
                  (s.code === '2418401' && combined.includes('java')) ||
                  (s.code === '2418403' && (combined.includes('dbms') || combined.includes('database')))
                );
              });
              if (matched) return `${matched.code} - ${matched.name}`;
              return rawSubj || 'General / Other';
            };

            if (folderView && !selectedFolder) {
              const groups = {};
              items.forEach((it) => {
                const k = getFolderKey(it);
                if (!groups[k]) groups[k] = [];
                groups[k].push(it);
              });
              const entries = Object.entries(groups).sort((a, b) => a[0].localeCompare(b[0]));

              return (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {entries.map(([folderName, list]) => (
                    <button
                      key={folderName}
                      type="button"
                      onClick={() => setSelectedFolder(folderName)}
                      className="glass rounded-2xl p-5 border-t-4 border-t-brand-600 text-left hover:border-brand-400 hover:-translate-y-0.5 transition-all flex flex-col justify-between gap-3 cursor-pointer"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span className="text-3xl">📁</span>
                        <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-blue-100 text-brand-700">
                          {list.length} {list.length === 1 ? 'file' : 'files'}
                        </span>
                      </div>
                      <div>
                        <h3 className="font-bold text-slate-900 text-sm truncate">{folderName}</h3>
                        <p className="text-xs text-slate-500 mt-0.5">Open folder →</p>
                      </div>
                    </button>
                  ))}
                </div>
              );
            }

            const displayItems = selectedFolder
              ? items.filter((it) => getFolderKey(it) === selectedFolder)
              : items;

            return (
              <div className="space-y-4">
                {selectedFolder && (
                  <div className="flex items-center justify-between glass rounded-xl px-4 py-2.5">
                    <span className="text-sm font-bold text-slate-900">📂 {selectedFolder}</span>
                    <button
                      type="button"
                      onClick={() => setSelectedFolder(null)}
                      className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-blue-50 text-brand-700 hover:bg-blue-100 transition"
                    >
                      ← All Subjects
                    </button>
                  </div>
                )}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {displayItems.map((item) => (
                    <ContentCard
                      key={item._id}
                      item={item}
                      bookmarked={bookmarkIds.has(item._id)}
                      onCompleteChange={handleCompleteChange}
                    />
                  ))}
                </div>
              </div>
            );
          })()}
        </div>
      </main>
    </div>
  );
}
