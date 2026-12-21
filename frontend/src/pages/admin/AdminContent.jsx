import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { adminApi } from '../../api/axios';
import Loader from '../../components/Loader';
import { CONTENT_TYPES, BRANCHES, SEMESTERS, SUBJECT_FOLDERS } from '../../constants/contentTypes';

// branches/semesters are always arrays now — in "create" mode the checkboxes
// let you pick more than one, so a single PDF can go out to e.g. both
// branches and every semester in one upload.
const emptyForm = { title: '', type: 'notes', branches: ['CSE'], semesters: [1], subject: '', ytUrl: '' };
const emptyBulkForm = { type: 'notes', branches: ['CSE'], semesters: [1], subject: '' };

function toggleValue(arr, value) {
  return arr.includes(value) ? arr.filter((v) => v !== value) : [...arr, value];
}

// Cloudinary's free plan hard-caps raw/PDF uploads at 10MB — matches
// backend/src/routes/content.js MAX_PDF_BYTES.
const MAX_PDF_BYTES = 10 * 1024 * 1024;
const MAX_PDF_LABEL = '10MB';
const COMPRESS_URL = 'https://www.ilovepdf.com/compress_pdf';

function formatSize(bytes) {
  return `${(bytes / (1024 * 1024)).toFixed(1)}MB`;
}

export default function AdminContent() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState(emptyForm);
  const [file, setFile] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [filterType, setFilterType] = useState('all');
  const [filterBranch, setFilterBranch] = useState('all');
  const [filterSem, setFilterSem] = useState('all');
  const [sortBy, setSortBy] = useState('newest');
  const [groupBySubject, setGroupBySubject] = useState(true);
  const [selectedSemFolder, setSelectedSemFolder] = useState(null);
  const [selectedSubject, setSelectedSubject] = useState(null);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');

  const [bulkMode, setBulkMode] = useState(false);
  const [bulkForm, setBulkForm] = useState(emptyBulkForm);
  const [bulkFiles, setBulkFiles] = useState([]);
  const [bulkSubmitting, setBulkSubmitting] = useState(false);

  function load() {
    setLoading(true);
    const params = {};
    if (filterType !== 'all') params.type = filterType;
    if (search) params.search = search;
    adminApi.get('/content/admin/all', { params }).then((res) => setItems(res.data)).finally(() => setLoading(false));
  }

  useEffect(() => {
    const debounce = setTimeout(load, 250);
    return () => clearTimeout(debounce);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filterType, search]);

  function update(key, value) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  function startEdit(item) {
    setEditingId(item._id);
    // Editing always targets one existing entry, so branch/semester stay
    // single-select here even though the create form allows multiple.
    setForm({
      title: item.title, type: item.type, branches: [item.branch],
      semesters: [item.semester], subject: item.subject || '',
      ytUrl: item.type === 'ytlink' ? item.fileUrl : '',
    });
    setFile(null);
    setBulkMode(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function cancelEdit() {
    setEditingId(null);
    setForm(emptyForm);
    setFile(null);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (form.type !== 'ytlink' && !file && !editingId) {
      toast.error('Please attach a PDF file');
      return;
    }
    if (form.branches.length === 0 || form.semesters.length === 0) {
      toast.error('Select at least one branch and one semester');
      return;
    }
    setSubmitting(true);
    try {
      const fd = new FormData();
      fd.append('title', form.title);
      fd.append('type', form.type);
      fd.append('subject', form.subject);
      if (form.type === 'ytlink') fd.append('ytUrl', form.ytUrl);
      if (file) fd.append('file', file);

      if (editingId) {
        // Editing one existing entry — plain single fields, matches PUT /:id.
        fd.append('branch', form.branches[0]);
        fd.append('semester', form.semesters[0]);
        await adminApi.put(`/content/${editingId}`, fd, { headers: { 'Content-Type': 'multipart/form-data' } });
        toast.success('Updated');
      } else {
        // Creating — send the full selection, backend fans it out to one
        // entry per branch × semester combination.
        fd.append('branches', JSON.stringify(form.branches));
        fd.append('semesters', JSON.stringify(form.semesters));
        const res = await adminApi.post('/content', fd, { headers: { 'Content-Type': 'multipart/form-data' } });
        const count = res.data.length;
        toast.success(count > 1 ? `Uploaded to ${count} branch/semester combinations` : 'Uploaded');
      }
      cancelEdit();
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Something went wrong');
    } finally {
      setSubmitting(false);
    }
  }

  async function handleBulkSubmit(e) {
    e.preventDefault();
    if (bulkFiles.length === 0) {
      toast.error('Select one or more PDF files');
      return;
    }
    if (bulkForm.branches.length === 0 || bulkForm.semesters.length === 0) {
      toast.error('Select at least one branch and one semester');
      return;
    }
    setBulkSubmitting(true);
    try {
      const fd = new FormData();
      fd.append('type', bulkForm.type);
      fd.append('branches', JSON.stringify(bulkForm.branches));
      fd.append('semesters', JSON.stringify(bulkForm.semesters));
      fd.append('subject', bulkForm.subject);
      bulkFiles.forEach((f) => fd.append('files', f));
      const res = await adminApi.post('/content/bulk', fd, { headers: { 'Content-Type': 'multipart/form-data' } });
      toast.success(`${res.data.length} entries created`);
      setBulkFiles([]);
      setBulkForm(emptyBulkForm);
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Bulk upload failed');
    } finally {
      setBulkSubmitting(false);
    }
  }

  async function handleDelete(id) {
    if (!confirm('Delete this item permanently?')) return;
    try {
      await adminApi.delete(`/content/${id}`);
      toast.success('Deleted');
      load();
    } catch {
      toast.error('Could not delete. Please try again.');
    }
  }

  async function togglePin(id) {
    try {
      const res = await adminApi.post(`/content/${id}/pin`);
      toast.success(res.data.pinned ? 'Pinned as must-read' : 'Unpinned');
      setItems((prev) => prev.map((i) => (i._id === id ? { ...i, pinned: res.data.pinned } : i)));
    } catch {
      toast.error('Could not update. Please try again.');
    }
  }

  function downloadCsv() {
    window.open(`${adminApi.defaults.baseURL}/content/admin/export.csv`, '_blank');
  }

  return (
    <div>
      <div className="glass rounded-2xl p-4 sm:p-5 flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="font-display text-2xl font-bold text-slate-900">Manage Content</h1>
          <p className="text-xs text-slate-500 mt-0.5">Upload, filter, pin, and organize notes, PYQs &amp; routines.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => { setShowForm((v) => !v); setBulkMode(false); }}
            className="text-xs px-4 py-2 rounded-xl btn-primary font-semibold shadow-sm hover:opacity-90 transition"
          >
            {showForm ? '✕ Close Form' : '+ Upload Resource'}
          </button>
          <button
            type="button"
            onClick={() => { setBulkMode((v) => !v); setShowForm(false); }}
            className="text-xs px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-slate-700 font-medium hover:bg-blue-50 transition"
          >
            {bulkMode ? '✕ Close Bulk' : '📦 Bulk Upload'}
          </button>
          <button
            type="button"
            onClick={downloadCsv}
            className="text-xs px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-slate-700 font-medium hover:bg-blue-50 transition"
          >
            ⬇️ Export CSV
          </button>
        </div>
      </div>

      {bulkMode ? (
        <form onSubmit={handleBulkSubmit} className="glass rounded-2xl p-6 mt-6 grid sm:grid-cols-2 gap-4">
          <h2 className="sm:col-span-2 font-semibold">Bulk upload PDFs (filename becomes the title)</h2>
          <label className="block">
            <span className="text-xs text-slate-600 mb-1 block">Category</span>
            <select value={bulkForm.type} onChange={(e) => setBulkForm((f) => ({ ...f, type: e.target.value }))} className={inputCls}>
              {CONTENT_TYPES.filter((t) => t.key !== 'ytlink').map((t) => <option key={t.key} value={t.key}>{t.label}</option>)}
            </select>
          </label>
          <label className="block">
            <span className="text-xs text-slate-600 mb-1 block">Subject Folder (applies to all)</span>
            <select value={bulkForm.subject} onChange={(e) => setBulkForm((f) => ({ ...f, subject: e.target.value }))} className={inputCls}>
              <option value="">General / Other</option>
              {SUBJECT_FOLDERS.filter((s) => bulkForm.semesters.length === 0 || bulkForm.semesters.includes(s.sem)).map((s) => (
                <option key={s.code} value={`${s.code} - ${s.name}`}>
                  Sem {s.sem} · {s.code} - {s.name}
                </option>
              ))}
            </select>
          </label>

          <CheckboxGroup
            label="Branches (select one or more)"
            options={BRANCHES}
            selected={bulkForm.branches}
            onToggle={(val) => setBulkForm((f) => ({ ...f, branches: toggleValue(f.branches, val) }))}
          />
          <CheckboxGroup
            label="Semesters (select one or more)"
            options={SEMESTERS}
            renderLabel={(s) => `Semester ${s}`}
            selected={bulkForm.semesters}
            onToggle={(val) => setBulkForm((f) => ({ ...f, semesters: toggleValue(f.semesters, val) }))}
          />

          <label className="block sm:col-span-2">
            <span className="text-xs text-slate-600 mb-1 block">
              PDF files (up to 20, max {MAX_PDF_LABEL} each) —{' '}
              <a href={COMPRESS_URL} target="_blank" rel="noopener noreferrer" className="text-brand-700 hover:underline">
                compress a file first
              </a>
            </span>
            <input
              type="file" accept="application/pdf" multiple
              onChange={(e) => {
                const chosen = Array.from(e.target.files || []);
                const tooBig = chosen.filter((f) => f.size > MAX_PDF_BYTES);
                const ok = chosen.filter((f) => f.size <= MAX_PDF_BYTES);
                if (tooBig.length > 0) {
                  toast.error(`${tooBig.length} file(s) over ${MAX_PDF_LABEL} were skipped: ${tooBig.map((f) => f.name).join(', ')}`);
                }
                setBulkFiles(ok);
              }}
              className={inputCls}
            />
            {bulkFiles.length > 0 && (
              <p className="text-xs text-slate-600 mt-1">
                {bulkFiles.length} file(s) × {bulkForm.branches.length} branch(es) × {bulkForm.semesters.length} semester(s) = {bulkFiles.length * bulkForm.branches.length * bulkForm.semesters.length} entries
              </p>
            )}
          </label>
          <button type="submit" disabled={bulkSubmitting} className="sm:col-span-2 btn-primary rounded-lg px-5 py-2.5 font-medium hover:opacity-90 transition disabled:opacity-50">
            {bulkSubmitting ? 'Uploading…' : `Upload ${bulkFiles.length || ''} file(s)`}
          </button>
        </form>
      ) : showForm ? (
        <form onSubmit={handleSubmit} className="glass rounded-2xl p-6 mt-6 grid sm:grid-cols-2 gap-4">
          <h2 className="sm:col-span-2 font-semibold">{editingId ? 'Edit resource' : 'Upload new resource'}</h2>

          <label className="block">
            <span className="text-xs text-slate-600 mb-1 block">Title</span>
            <input required value={form.title} onChange={(e) => update('title', e.target.value)} className={inputCls} />
          </label>
          <label className="block">
            <span className="text-xs text-slate-600 mb-1 block">Category</span>
            <select value={form.type} onChange={(e) => update('type', e.target.value)} className={inputCls} disabled={!!editingId}>
              {CONTENT_TYPES.map((t) => <option key={t.key} value={t.key}>{t.label}</option>)}
            </select>
          </label>

          {editingId ? (
            <>
              <label className="block">
                <span className="text-xs text-slate-600 mb-1 block">Branch</span>
                <select value={form.branches[0]} onChange={(e) => update('branches', [e.target.value])} className={inputCls}>
                  {BRANCHES.map((b) => <option key={b} value={b}>{b}</option>)}
                </select>
              </label>
              <label className="block">
                <span className="text-xs text-slate-600 mb-1 block">Semester</span>
                <select value={form.semesters[0]} onChange={(e) => update('semesters', [Number(e.target.value)])} className={inputCls}>
                  {SEMESTERS.map((s) => <option key={s} value={s}>Semester {s}</option>)}
                </select>
              </label>
            </>
          ) : (
            <>
              <CheckboxGroup
                label="Branches (select one or more)"
                options={BRANCHES}
                selected={form.branches}
                onToggle={(val) => update('branches', toggleValue(form.branches, val))}
              />
              <CheckboxGroup
                label="Semesters (select one or more)"
                options={SEMESTERS}
                renderLabel={(s) => `Semester ${s}`}
                selected={form.semesters}
                onToggle={(val) => update('semesters', toggleValue(form.semesters, val))}
              />
            </>
          )}

          <label className="block">
            <span className="text-xs text-slate-600 mb-1 block">Subject Folder</span>
            <select value={form.subject} onChange={(e) => update('subject', e.target.value)} className={inputCls}>
              <option value="">General / Other</option>
              {SUBJECT_FOLDERS.filter((s) => form.semesters.length === 0 || form.semesters.includes(s.sem)).map((s) => (
                <option key={s.code} value={`${s.code} - ${s.name}`}>
                  Sem {s.sem} · {s.code} - {s.name}
                </option>
              ))}
            </select>
          </label>

          {form.type === 'ytlink' ? (
            <label className="block">
              <span className="text-xs text-slate-600 mb-1 block">YouTube URL</span>
              <input required value={form.ytUrl} onChange={(e) => update('ytUrl', e.target.value)} className={inputCls} />
            </label>
          ) : (
            <label className="block">
              <span className="text-xs text-slate-600 mb-1 block">
                PDF file (max {MAX_PDF_LABEL}) {editingId && '— leave empty to keep current file'} —{' '}
                <a href={COMPRESS_URL} target="_blank" rel="noopener noreferrer" className="text-brand-700 hover:underline">
                  compress it first
                </a>
              </span>
              <input
                type="file" accept="application/pdf"
                onChange={(e) => {
                  const f = e.target.files?.[0] || null;
                  if (f && f.size > MAX_PDF_BYTES) {
                    toast.error(`"${f.name}" is ${formatSize(f.size)} — compress it to under ${MAX_PDF_LABEL} first (see link above)`);
                    e.target.value = '';
                    setFile(null);
                    return;
                  }
                  setFile(f);
                }}
                className={inputCls}
              />
            </label>
          )}

          {!editingId && form.branches.length > 0 && form.semesters.length > 0 && (
            <p className="sm:col-span-2 text-xs text-slate-600 -mt-1">
              This will create {form.branches.length * form.semesters.length} entr{form.branches.length * form.semesters.length === 1 ? 'y' : 'ies'}:{' '}
              {form.branches.flatMap((b) => form.semesters.map((s) => `${b} sem ${s}`)).join(', ')}
            </p>
          )}

          <div className="sm:col-span-2 flex gap-3">
            <button type="submit" disabled={submitting} className="btn-primary rounded-lg px-5 py-2.5 font-medium hover:opacity-90 transition disabled:opacity-50">
              {submitting ? 'Saving…' : editingId ? 'Save changes' : 'Upload'}
            </button>
            {editingId && (
              <button type="button" onClick={cancelEdit} className="rounded-lg px-5 py-2.5 border border-slate-200 hover:bg-white transition">
                Cancel
              </button>
            )}
          </div>
        </form>
      ) : null}

      <div className="glass rounded-2xl p-4 mt-6 mb-4 space-y-3">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <h2 className="font-bold text-slate-900 text-base">
            {selectedSubject
              ? `📁 Sem ${selectedSemFolder} / ${selectedSubject}`
              : selectedSemFolder
              ? `📁 Semester ${selectedSemFolder} Subjects`
              : `All Resources (${items.length})`}
          </h2>
          <div className="flex items-center gap-2">
            {selectedSubject && (
              <button
                type="button"
                onClick={() => { setSelectedSubject(null); setPage(1); }}
                className="text-xs px-3 py-1.5 rounded-lg bg-blue-50 text-brand-700 font-semibold hover:bg-blue-100 transition"
              >
                ← Back to Sem {selectedSemFolder}
              </button>
            )}
            {selectedSemFolder && !selectedSubject && (
              <button
                type="button"
                onClick={() => { setSelectedSemFolder(null); setPage(1); }}
                className="text-xs px-3 py-1.5 rounded-lg bg-blue-50 text-brand-700 font-semibold hover:bg-blue-100 transition"
              >
                ← All Semesters
              </button>
            )}
            <button
              type="button"
              onClick={() => { setGroupBySubject((v) => !v); setSelectedSemFolder(null); setSelectedSubject(null); setPage(1); }}
              className={`text-xs px-3 py-1.5 rounded-lg border font-medium transition ${
                groupBySubject
                  ? 'bg-brand-600 text-white border-brand-600'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-blue-50'
              }`}
            >
              {groupBySubject ? '📁 Folder View' : '📄 Flat List'}
            </button>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
          <input
            placeholder="Search title/subject…"
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1); }}
            className="w-full px-3 py-2 rounded-xl bg-white border border-slate-200 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-brand-600"
          />
          <select value={filterBranch} onChange={(e) => { setFilterBranch(e.target.value); setPage(1); }} className="w-full px-3 py-2 rounded-xl bg-white border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-brand-600">
            <option value="all">All Branches</option>
            {BRANCHES.map((b) => <option key={b} value={b}>{b}</option>)}
          </select>
          <select value={filterSem} onChange={(e) => { setFilterSem(e.target.value); setPage(1); }} className="w-full px-3 py-2 rounded-xl bg-white border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-brand-600">
            <option value="all">All Semesters</option>
            {SEMESTERS.map((s) => <option key={s} value={String(s)}>Sem {s}</option>)}
          </select>
          <select value={filterType} onChange={(e) => { setFilterType(e.target.value); setPage(1); }} className="w-full px-3 py-2 rounded-xl bg-white border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-brand-600">
            <option value="all">All Categories</option>
            {CONTENT_TYPES.map((t) => <option key={t.key} value={t.key}>{t.label}</option>)}
          </select>
          <select value={sortBy} onChange={(e) => { setSortBy(e.target.value); setPage(1); }} className="w-full px-3 py-2 rounded-xl bg-white border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-brand-600">
            <option value="newest">Sort: Newest</option>
            <option value="oldest">Sort: Oldest</option>
            <option value="title">Sort: Title A–Z</option>
            <option value="downloads">Sort: Most Downloaded</option>
            <option value="semester">Sort: Semester</option>
          </select>
        </div>
      </div>

      {loading ? <Loader /> : (() => {
        const filtered = items
          .filter((item) => filterBranch === 'all' || item.branch === filterBranch)
          .filter((item) => filterSem === 'all' || String(item.semester) === filterSem)
          .sort((a, b) => {
            if (sortBy === 'oldest') return new Date(a.createdAt || 0) - new Date(b.createdAt || 0);
            if (sortBy === 'title') return (a.title || '').localeCompare(b.title || '');
            if (sortBy === 'downloads') return (b.downloadCount || 0) - (a.downloadCount || 0);
            if (sortBy === 'semester') return (a.semester || 0) - (b.semester || 0);
            return new Date(b.createdAt || 0) - new Date(a.createdAt || 0);
          });
        const getSubjectKey = (item) => {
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
              (s.code === '2418403' && (combined.includes('dbms') || combined.includes('database'))) ||
              (s.code === '2418301' && combined.includes('data structure')) ||
              (s.code === '2418302' && combined.includes('operating system')) ||
              (s.code === '2418305' && combined.includes('python'))
            );
          });
          if (matched) return `${matched.code} - ${matched.name}`;
          return 'General / Routine & Syllabus';
        };

        if (groupBySubject && !selectedSemFolder) {
          return (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {SEMESTERS.map((sem) => {
                const count = filtered.filter((it) => Number(it.semester) === sem).length;
                return (
                  <button
                    key={sem}
                    type="button"
                    onClick={() => { setSelectedSemFolder(sem); setPage(1); }}
                    className="glass rounded-2xl p-5 border-t-4 border-t-brand-600 text-left hover:border-brand-400 hover:-translate-y-0.5 transition-all flex flex-col justify-between gap-3 cursor-pointer"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-3xl">📁</span>
                      <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-blue-100 text-brand-700">
                        {count} {count === 1 ? 'file' : 'files'}
                      </span>
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900 text-base">Semester {sem}</h3>
                      <p className="text-xs text-slate-500 mt-0.5">Open subject folders →</p>
                    </div>
                  </button>
                );
              })}
            </div>
          );
        }

        if (groupBySubject && selectedSemFolder && !selectedSubject) {
          const semItems = filtered.filter((it) => Number(it.semester) === selectedSemFolder);
          const groups = {};
          semItems.forEach((it) => {
            const key = getSubjectKey(it);
            if (!groups[key]) groups[key] = [];
            groups[key].push(it);
          });
          const groupEntries = Object.entries(groups).sort((a, b) => a[0].localeCompare(b[0]));

          return (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {groupEntries.length === 0 && (
                <div className="sm:col-span-2 lg:col-span-3 glass rounded-xl p-6 text-center text-sm text-slate-500">
                  No files in Semester {selectedSemFolder} yet.
                </div>
              )}
              {groupEntries.map(([subj, list]) => (
                <button
                  key={subj}
                  type="button"
                  onClick={() => { setSelectedSubject(subj); setPage(1); }}
                  className="glass rounded-2xl p-4 border-t-4 border-t-sky-500 text-left hover:border-brand-400 hover:-translate-y-0.5 transition-all flex flex-col justify-between gap-3 cursor-pointer"
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-2xl">📂</span>
                    <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-sky-100 text-sky-700">
                      {list.length} {list.length === 1 ? 'file' : 'files'}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-sm truncate">{subj}</h3>
                    <p className="text-xs text-slate-500 mt-0.5">Click to manage files →</p>
                  </div>
                </button>
              ))}
            </div>
          );
        }

        const activeList = selectedSubject
          ? filtered.filter((it) => Number(it.semester) === selectedSemFolder && getSubjectKey(it) === selectedSubject)
          : filtered;

        const PER_PAGE = 10;
        const totalPages = Math.max(1, Math.ceil(activeList.length / PER_PAGE));
        const safePage = Math.min(page, totalPages);
        const paged = activeList.slice((safePage - 1) * PER_PAGE, safePage * PER_PAGE);

        return (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {paged.length === 0 && (
                <div className="md:col-span-2 glass rounded-xl p-6 text-center text-sm text-slate-500">
                  No resources match your filters.
                </div>
              )}
              {paged.map((item) => (
                <div key={item._id} className="glass rounded-2xl p-4 border-t-4 border-t-brand-500 flex flex-col justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-1.5 mb-2">
                      <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-blue-100 text-brand-700">{item.branch}</span>
                      <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-sky-100 text-sky-700">Sem {item.semester}</span>
                      <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">{CONTENT_TYPES.find((t) => t.key === item.type)?.label}</span>
                    </div>
                    <p className="text-sm font-bold text-slate-900 truncate flex items-center gap-1.5">
                      {item.pinned && <span title="Must read">📌</span>}
                      {item.title}
                    </p>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {item.downloadCount} downloads
                    </p>
                  </div>
                  <div className="flex gap-2 pt-2 border-t border-slate-100">
                    <button onClick={() => togglePin(item._id)} className="flex-1 text-xs py-1.5 rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-blue-50 transition">
                      {item.pinned ? 'Unpin' : '📌 Pin'}
                    </button>
                    <button onClick={() => { setShowForm(true); startEdit(item); }} className="flex-1 text-xs py-1.5 rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-blue-50 transition">
                      ✏️ Edit
                    </button>
                    <button onClick={() => handleDelete(item._id)} className="flex-1 text-xs py-1.5 rounded-lg border border-red-200 bg-red-50 text-red-600 hover:bg-red-100 transition">
                      🗑️ Delete
                    </button>
                  </div>
                </div>
              ))}
          {items.length === 0 && <p className="text-slate-600 text-sm">Nothing here yet.</p>}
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
                  Page {safePage} of {totalPages} ({filtered.length} items)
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

function CheckboxGroup({ label, options, selected, onToggle, renderLabel }) {
  return (
    <div className="block">
      <span className="text-xs text-slate-600 mb-1 block">{label}</span>
      <div className="flex flex-wrap gap-2">
        {options.map((opt) => {
          const checked = selected.includes(opt);
          return (
            <label
              key={opt}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-lg border text-sm cursor-pointer transition ${checked ? 'border-brand-400 bg-brand-500/15 text-white' : 'border-slate-200 text-slate-600 hover:bg-white'}`}
            >
              <input type="checkbox" checked={checked} onChange={() => onToggle(opt)} className="accent-brand-500" />
              {renderLabel ? renderLabel(opt) : opt}
            </label>
          );
        })}
      </div>
    </div>
  );
}

const inputCls = 'w-full bg-white border border-slate-200 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-brand-400';
