import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { adminApi } from '../../api/axios';
import Loader from '../../components/Loader';
import { BRANCHES, SEMESTERS } from '../../constants/contentTypes';

export default function AdminStudents() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({});
  const [selected, setSelected] = useState(new Set());
  const [promoting, setPromoting] = useState(false);
  const [filterBranch, setFilterBranch] = useState('all');
  const [filterSem, setFilterSem] = useState('all');
  const [sortBy, setSortBy] = useState('newest');
  const [page, setPage] = useState(1);
  const [showAdd, setShowAdd] = useState(false);
  const [adding, setAdding] = useState(false);
  const [addForm, setAddForm] = useState({ name: '', boardRegNo: '', branch: 'CSE', semester: 1, boardEmail: '', password: '' });

  async function handleAddStudent(e) {
    e.preventDefault();
    setAdding(true);
    try {
      await adminApi.post('/auth/register', { ...addForm, semester: Number(addForm.semester) });
      toast.success('Student added!');
      setShowAdd(false);
      setAddForm({ name: '', boardRegNo: '', branch: 'CSE', semester: 1, boardEmail: '', password: '' });
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not add student');
    } finally {
      setAdding(false);
    }
  }

  function load() {
    setLoading(true);
    adminApi.get('/admin/students').then((res) => setStudents(res.data)).finally(() => setLoading(false));
  }
  useEffect(load, []);

  function startEdit(s) {
    setEditingId(s._id);
    setEditForm({ name: s.name, branch: s.branch, semester: s.semester, boardEmail: s.boardEmail, boardRollNumber: s.boardRollNumber, boardRegNo: s.boardRegNo });
  }

  async function saveEdit(id) {
    try {
      await adminApi.put(`/admin/students/${id}`, editForm);
      toast.success('Updated');
      setEditingId(null);
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not update');
    }
  }

  async function handleDelete(id) {
    if (!confirm('Remove this student account permanently?')) return;
    try {
      await adminApi.delete(`/admin/students/${id}`);
      toast.success('Removed');
      load();
    } catch {
      toast.error('Could not delete. Please try again.');
    }
  }

  function toggleSelect(id) {
    setSelected((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  }

  async function handlePromote() {
    if (selected.size === 0) {
      toast.error('Select at least one student');
      return;
    }
    if (!confirm(`Promote ${selected.size} student(s) to their next semester?`)) return;
    setPromoting(true);
    try {
      const res = await adminApi.post('/admin/students/promote-semester', { studentIds: [...selected] });
      toast.success(`${res.data.promoted} student(s) promoted`);
      setSelected(new Set());
      load();
    } catch {
      toast.error('Could not promote students');
    } finally {
      setPromoting(false);
    }
  }

  function downloadCsv() {
    window.open(`${adminApi.defaults.baseURL}/admin/students/export.csv`, '_blank');
  }

  const filtered = students
    .filter((s) => filterBranch === 'all' || s.branch === filterBranch)
    .filter((s) => filterSem === 'all' || String(s.semester) === filterSem)
    .filter((s) => [s.name, s.boardEmail, s.boardRegNo].join(' ').toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => {
      if (sortBy === 'name') return (a.name || '').localeCompare(b.name || '');
      if (sortBy === 'semester') return (a.semester || 0) - (b.semester || 0);
      if (sortBy === 'downloads') return (b.downloadCount || 0) - (a.downloadCount || 0);
      return new Date(b.createdAt || 0) - new Date(a.createdAt || 0);
    });

  const PER_PAGE = 8;
  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const safePage = Math.min(page, totalPages);
  const paged = filtered.slice((safePage - 1) * PER_PAGE, safePage * PER_PAGE);

  return (
    <div>
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <h1 className="font-display text-2xl font-bold text-slate-900">Students ({filtered.length})</h1>
        <div className="flex gap-2 items-center flex-wrap">
          {selected.size > 0 && (
            <button onClick={handlePromote} disabled={promoting} className="text-xs px-3 py-2 rounded-lg btn-primary disabled:opacity-50">
              {promoting ? 'Promoting…' : `Promote ${selected.size} to next sem`}
            </button>
          )}
          <button
            onClick={() => setShowAdd((v) => !v)}
            className="text-xs px-3.5 py-2 rounded-lg btn-primary font-semibold"
          >
            {showAdd ? '✕ Close' : '+ Add Student'}
          </button>
          <button onClick={downloadCsv} className="text-xs px-3 py-2 rounded-lg border border-slate-200 bg-white hover:bg-blue-50">Export CSV</button>
        </div>
      </div>

      {showAdd && (
        <form onSubmit={handleAddStudent} className="glass rounded-2xl p-5 mt-4 grid sm:grid-cols-3 gap-3">
          <input required className={inputCls} placeholder="Full Name" value={addForm.name} onChange={(e) => setAddForm((f) => ({ ...f, name: e.target.value }))} />
          <input required className={inputCls} placeholder="10-digit Board Reg No" value={addForm.boardRegNo} onChange={(e) => setAddForm((f) => ({ ...f, boardRegNo: e.target.value }))} />
          <input required type="email" className={inputCls} placeholder="Board Email" value={addForm.boardEmail} onChange={(e) => setAddForm((f) => ({ ...f, boardEmail: e.target.value }))} />
          <select className={inputCls} value={addForm.branch} onChange={(e) => setAddForm((f) => ({ ...f, branch: e.target.value }))}>
            {BRANCHES.map((b) => <option key={b} value={b}>{b}</option>)}
          </select>
          <select className={inputCls} value={addForm.semester} onChange={(e) => setAddForm((f) => ({ ...f, semester: Number(e.target.value) }))}>
            {SEMESTERS.map((sem) => <option key={sem} value={sem}>Semester {sem}</option>)}
          </select>
          <input required type="password" className={inputCls} placeholder="Password (min 6 chars)" value={addForm.password} onChange={(e) => setAddForm((f) => ({ ...f, password: e.target.value }))} />
          <div className="sm:col-span-3">
            <button type="submit" disabled={adding} className="btn-primary px-5 py-2 rounded-xl text-xs font-semibold">
              {adding ? 'Adding…' : 'Create Student Account'}
            </button>
          </div>
        </form>
      )}

      {/* Search, Filter & Sort Toolbar */}
      <div className="glass rounded-2xl p-3 mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
        <input
          placeholder="Search name, email, reg no…"
          value={search}
          onChange={(e) => { setSearch(e.target.value); setPage(1); }}
          className={inputCls}
        />
        <select value={filterBranch} onChange={(e) => { setFilterBranch(e.target.value); setPage(1); }} className={inputCls}>
          <option value="all">All Branches</option>
          {BRANCHES.map((b) => <option key={b} value={b}>{b}</option>)}
        </select>
        <select value={filterSem} onChange={(e) => { setFilterSem(e.target.value); setPage(1); }} className={inputCls}>
          <option value="all">All Semesters</option>
          {SEMESTERS.map((sem) => <option key={sem} value={String(sem)}>Semester {sem}</option>)}
        </select>
        <select value={sortBy} onChange={(e) => { setSortBy(e.target.value); setPage(1); }} className={inputCls}>
          <option value="newest">Sort: Newest</option>
          <option value="name">Sort: Name A–Z</option>
          <option value="semester">Sort: Semester</option>
          <option value="downloads">Sort: Most Downloads</option>
        </select>
      </div>

      {loading ? <Loader /> : (
        <>
        <div className="mt-4 space-y-2">
          {paged.map((s) => (
            <div key={s._id} className="glass rounded-lg p-3">
              {editingId === s._id ? (
                <div className="grid sm:grid-cols-3 gap-2">
                  <input className={inputCls} value={editForm.name} onChange={(e) => setEditForm((f) => ({ ...f, name: e.target.value }))} placeholder="Name" />
                  <select className={inputCls} value={editForm.branch} onChange={(e) => setEditForm((f) => ({ ...f, branch: e.target.value }))}>
                    {BRANCHES.map((b) => <option key={b} value={b}>{b}</option>)}
                  </select>
                  <select className={inputCls} value={editForm.semester} onChange={(e) => setEditForm((f) => ({ ...f, semester: Number(e.target.value) }))}>
                    {SEMESTERS.map((sem) => <option key={sem} value={sem}>Semester {sem}</option>)}
                  </select>
                  <input className={inputCls} value={editForm.boardEmail} onChange={(e) => setEditForm((f) => ({ ...f, boardEmail: e.target.value }))} placeholder="Email" />
                  <input className={inputCls} value={editForm.boardRollNumber} onChange={(e) => setEditForm((f) => ({ ...f, boardRollNumber: e.target.value }))} placeholder="Roll number" />
                  <input className={inputCls} value={editForm.boardRegNo} onChange={(e) => setEditForm((f) => ({ ...f, boardRegNo: e.target.value }))} placeholder="Reg no." />
                  <div className="sm:col-span-3 flex gap-2 mt-1">
                    <button onClick={() => saveEdit(s._id)} className="text-xs px-3 py-1.5 rounded-lg btn-primary">Save</button>
                    <button onClick={() => setEditingId(null)} className="text-xs px-3 py-1.5 rounded-lg border border-slate-200">Cancel</button>
                  </div>
                </div>
              ) : (
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <input type="checkbox" checked={selected.has(s._id)} onChange={() => toggleSelect(s._id)} />
                    <img src={s.dpUrl || `https://ui-avatars.com/api/?name=${encodeURIComponent(s.name)}&background=4f46e5&color=fff`} className="h-9 w-9 rounded-full object-cover" />
                    <div className="min-w-0">
                      <p className="text-sm font-medium truncate">{s.name}</p>
                      <p className="text-xs text-slate-600 truncate">
                        {s.boardEmail} · {s.branch} · Sem {s.semester} · Reg {s.boardRegNo} · {s.totalDownloads || 0} downloads · last login {s.lastLoginAt ? new Date(s.lastLoginAt).toLocaleDateString() : 'never'}
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-2 shrink-0">
                    <button onClick={() => startEdit(s)} className="text-xs px-3 py-1.5 rounded-lg border border-slate-200 hover:bg-white">Edit</button>
                    <button onClick={() => handleDelete(s._id)} className="text-xs px-3 py-1.5 rounded-lg border border-red-400/30 text-red-300 hover:bg-red-400/10">Remove</button>
                  </div>
                </div>
              )}
            </div>
          ))}
          {filtered.length === 0 && <p className="text-slate-600 text-sm">No students found.</p>}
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

const inputCls = 'w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-brand-400';
