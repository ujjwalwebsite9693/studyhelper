import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { adminApi } from '../../api/axios';
import { SUBJECT_FOLDERS, SEMESTERS } from '../../constants/contentTypes';
import Loader from '../../components/Loader';

export default function AdminSubjectGuides() {
  const [guides, setGuides] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [editingId, setEditingId] = useState(null);

  // Form State
  const [branch, setBranch] = useState('BOTH');
  const [semester, setSemester] = useState(1);
  const [selectedCode, setSelectedCode] = useState('');
  const [title, setTitle] = useState('');
  const [subjectCode, setSubjectCode] = useState('');
  const [syllabusUrl, setSyllabusUrl] = useState('');
  const [pdfFile, setPdfFile] = useState(null);

  // Filter, Sort & Pagination State
  const [search, setSearch] = useState('');
  const [filterSem, setFilterSem] = useState('all');
  const [sortBy, setSortBy] = useState('semester');
  const [page, setPage] = useState(1);

  const semSubjects = SUBJECT_FOLDERS.filter((s) => s.sem === Number(semester));

  const fetchGuides = async () => {
    setLoading(true);
    try {
      const res = await adminApi.get('/subjects/public?limit=100');
      setGuides(res.data.guides || res.data || []);
    } catch {
      toast.error('Failed to load subject syllabi');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGuides();
  }, []);

  const handleSubjectSelect = (code) => {
    setSelectedCode(code);
    const found = SUBJECT_FOLDERS.find((s) => s.code === code);
    if (found) {
      setTitle(found.name);
      setSubjectCode(found.code);
    } else {
      setTitle('');
      setSubjectCode('');
    }
  };

  const resetForm = () => {
    setEditingId(null);
    setBranch('BOTH');
    setSemester(1);
    setSelectedCode('');
    setTitle('');
    setSubjectCode('');
    setSyllabusUrl('');
  };

  const handleEdit = (g) => {
    setEditingId(g._id);
    setBranch(g.branch || 'BOTH');
    setSemester(g.semester || 1);
    setSelectedCode(g.subjectCode || '');
    setTitle(g.title || '');
    setSubjectCode(g.subjectCode || '');
    setSyllabusUrl(g.syllabusUrl || '');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this subject syllabus?')) return;
    try {
      await adminApi.delete(`/subjects/${id}`);
      toast.success('Subject syllabus deleted');
      fetchGuides();
    } catch {
      toast.error('Failed to delete');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) {
      toast.error('Please select a subject');
      return;
    }
    setSubmitting(true);
    try {
      let finalUrl = syllabusUrl.trim();
      if (pdfFile) {
        const fd = new FormData();
        fd.append('title', `${title.trim()} Syllabus`);
        fd.append('category', 'Syllabus');
        fd.append('file', pdfFile);
        const uploadRes = await adminApi.post('/documents', fd, {
          headers: { 'Content-Type': 'multipart/form-data' },
        });
        finalUrl = uploadRes.data.fileUrl || finalUrl;
      }

      const slug = `${subjectCode || 'subj'}-${title}`
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');

      const payload = {
        title: title.trim(),
        subjectCode: subjectCode.trim(),
        syllabusUrl: finalUrl,
        slug,
        branch,
        semester: Number(semester),
      };

      if (editingId) {
        await adminApi.put(`/subjects/${editingId}`, payload);
        toast.success('Subject syllabus updated!');
      } else {
        await adminApi.post('/subjects', payload);
        toast.success('Subject syllabus added!');
      }
      setPdfFile(null);
      resetForm();
      fetchGuides();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Error saving subject syllabus');
    } finally {
      setSubmitting(false);
    }
  };

  const filtered = guides
    .filter((g) => filterSem === 'all' || String(g.semester) === filterSem)
    .filter((g) => {
      const q = search.trim().toLowerCase();
      if (!q) return true;
      return (
        (g.title || '').toLowerCase().includes(q) ||
        (g.subjectCode || '').toLowerCase().includes(q)
      );
    })
    .sort((a, b) => {
      if (sortBy === 'title') return (a.title || '').localeCompare(b.title || '');
      if (sortBy === 'newest') return new Date(b.createdAt || 0) - new Date(a.createdAt || 0);
      return (a.semester || 0) - (b.semester || 0);
    });

  const PER_PAGE = 6;
  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const safePage = Math.min(page, totalPages);
  const paged = filtered.slice((safePage - 1) * PER_PAGE, safePage * PER_PAGE);

  const inputCls =
    'w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-brand-600';

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-slate-900">Subject Syllabus</h1>
        <p className="text-xs text-slate-500 mt-0.5">
          Select semester &amp; subject, and attach its official Syllabus PDF link.
        </p>
      </div>

      {/* Simple Syllabus Form */}
      <form onSubmit={handleSubmit} className="glass rounded-2xl p-5 sm:p-6 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Branch</label>
            <select value={branch} onChange={(e) => setBranch(e.target.value)} className={inputCls}>
              <option value="BOTH">BOTH (CSE &amp; IT)</option>
              <option value="CSE">CSE</option>
              <option value="IT">IT</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Semester</label>
            <select
              value={semester}
              onChange={(e) => {
                setSemester(Number(e.target.value));
                setSelectedCode('');
                setTitle('');
                setSubjectCode('');
              }}
              className={inputCls}
            >
              {SEMESTERS.map((s) => (
                <option key={s} value={s}>Semester {s}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Subject (Sem {semester})</label>
            <select
              value={selectedCode}
              onChange={(e) => handleSubjectSelect(e.target.value)}
              className={inputCls}
              required={!editingId}
            >
              <option value="">-- Select Subject --</option>
              {semSubjects.map((s) => (
                <option key={s.code} value={s.code}>
                  {s.code} - {s.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Subject Code</label>
            <input
              value={subjectCode}
              onChange={(e) => setSubjectCode(e.target.value)}
              placeholder="e.g. 2618102"
              className={inputCls}
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Upload Syllabus PDF (max 10MB)</label>
            <input
              type="file"
              accept="application/pdf"
              onChange={(e) => setPdfFile(e.target.files?.[0] || null)}
              className={inputCls}
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Or Paste PDF URL</label>
            <input
              type="url"
              required={!pdfFile}
              value={syllabusUrl}
              onChange={(e) => setSyllabusUrl(e.target.value)}
              placeholder="https://.../syllabus.pdf"
              className={inputCls}
            />
          </div>
        </div>

        <div className="flex gap-3 pt-1">
          <button
            type="submit"
            disabled={submitting}
            className="btn-primary px-5 py-2.5 rounded-xl text-sm font-semibold hover:opacity-90 transition disabled:opacity-50"
          >
            {submitting ? 'Saving...' : editingId ? 'Save Changes' : '+ Add Syllabus PDF'}
          </button>
          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              className="px-5 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-700 text-sm font-medium hover:bg-slate-50 transition"
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      {/* Search, Filter & Sort Toolbar */}
      <div className="glass rounded-2xl p-4 space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="font-bold text-slate-900 text-base">All Subject Syllabi ({filtered.length})</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          <input
            placeholder="Search subject or code..."
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1); }}
            className={inputCls}
          />
          <select
            value={filterSem}
            onChange={(e) => { setFilterSem(e.target.value); setPage(1); }}
            className={inputCls}
          >
            <option value="all">All Semesters</option>
            {SEMESTERS.map((s) => (
              <option key={s} value={String(s)}>Semester {s}</option>
            ))}
          </select>
          <select
            value={sortBy}
            onChange={(e) => { setSortBy(e.target.value); setPage(1); }}
            className={inputCls}
          >
            <option value="semester">Sort: Semester</option>
            <option value="title">Sort: Title A–Z</option>
            <option value="newest">Sort: Newest</option>
          </select>
        </div>
      </div>

      {/* Compact 2-Column Cards */}
      {loading ? (
        <Loader />
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {paged.length === 0 && (
              <div className="md:col-span-2 glass rounded-xl p-6 text-center text-sm text-slate-500">
                No subject syllabi found.
              </div>
            )}
            {paged.map((g) => (
              <div key={g._id} className="glass rounded-2xl p-4 border-t-4 border-t-brand-600 flex flex-col justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center gap-1.5 mb-2">
                    <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-blue-100 text-brand-700">{g.branch}</span>
                    <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-sky-100 text-sky-700">Sem {g.semester}</span>
                    {g.subjectCode && (
                      <span className="text-[11px] font-mono font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-600">
                        {g.subjectCode}
                      </span>
                    )}
                  </div>
                  <h3 className="font-bold text-slate-900 text-sm">{g.title}</h3>
                </div>

                <div className="flex gap-2 pt-2 border-t border-slate-100">
                  {g.syllabusUrl && (
                    <a
                      href={g.syllabusUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="flex-1 text-center text-xs py-1.5 rounded-lg bg-blue-50 text-brand-700 font-semibold hover:bg-blue-100 transition"
                    >
                      📄 View PDF ↗
                    </a>
                  )}
                  <button
                    onClick={() => handleEdit(g)}
                    className="flex-1 text-xs py-1.5 rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-blue-50 transition"
                  >
                    ✏️ Edit
                  </button>
                  <button
                    onClick={() => handleDelete(g._id)}
                    className="flex-1 text-xs py-1.5 rounded-lg border border-red-200 bg-red-50 text-red-600 hover:bg-red-100 transition"
                  >
                    🗑️ Delete
                  </button>
                </div>
              </div>
            ))}
          </div>

          {totalPages > 1 && (
            <div className="flex items-center justify-between glass rounded-xl p-3">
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
