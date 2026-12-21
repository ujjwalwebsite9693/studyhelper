import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { adminApi } from '../../api/axios';
import Loader from '../../components/Loader';

const quickBoxes = [
  { to: '/admin/content', icon: '📚', label: 'Content', desc: 'Notes & PYQs' },
  { to: '/admin/documents', icon: '📄', label: 'Documents', desc: 'PDF Uploads' },
  { to: '/admin/subject-guides', icon: '📖', label: 'Syllabus', desc: 'Subject PDFs' },
  { to: '/admin/students', icon: '🎓', label: 'Students', desc: 'Manage Users' },
  { to: '/admin/notices', icon: '📢', label: 'Notices', desc: 'Ticker & Alerts' },
  { to: '/admin/reports', icon: '🚩', label: 'Reports', desc: 'Issue Tickets' },
  { to: '/admin/faq', icon: '❓', label: 'Help & FAQ', desc: 'Q&A Items' },
  { to: '/admin/logs', icon: '📜', label: 'Activity', desc: 'Admin Logs' },
];

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [top, setTop] = useState([]);
  const [today, setToday] = useState(null);

  useEffect(() => {
    adminApi.get('/admin/stats').then((res) => setStats(res.data)).catch(() => {});
    adminApi.get('/content/admin/top', { params: { limit: 5 } }).then((res) => setTop(res.data)).catch(() => {});
    adminApi.get('/admin/today').then((res) => setToday(res.data)).catch(() => {});
  }, []);

  if (!stats) return <Loader />;

  return (
    <div>
      <h1 className="font-display text-2xl font-bold text-slate-900">Admin Overview</h1>
      <p className="text-xs text-slate-500 mt-1">Quick jump to any section or check live platform stats.</p>

      {/* Compact Square Navigation Boxes */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-5">
        {quickBoxes.map((box) => (
          <Link
            key={box.to}
            to={box.to}
            className="glass rounded-2xl p-4 hover:border-brand-400 hover:-translate-y-0.5 transition-all flex flex-col justify-between"
          >
            <div className="text-2xl mb-2">{box.icon}</div>
            <div>
              <div className="font-bold text-sm text-slate-900">{box.label}</div>
              <div className="text-[11px] text-slate-500">{box.desc}</div>
            </div>
          </Link>
        ))}
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mt-6">
        <StatCard label="Total students" value={stats.totalStudents} />
        <StatCard label="Total resources" value={stats.totalContent} />
        <StatCard label="Notices sent" value={stats.totalNotices} />
      </div>

      {today && (
        <div className="grid grid-cols-2 gap-4 mt-4">
          <div className="glass rounded-xl p-4 border-l-4 border-l-accent-500">
            <span className="text-xs text-slate-500">New signups today</span>
            <p className="font-display text-2xl font-bold mt-1">{today.newSignupsToday}</p>
          </div>
          <div className="glass rounded-xl p-4 border-l-4 border-l-accent-500">
            <span className="text-xs text-slate-500">Downloads today</span>
            <p className="font-display text-2xl font-bold mt-1">{today.downloadsToday}</p>
          </div>
        </div>
      )}

      <div className="grid sm:grid-cols-2 gap-4 mt-8">
        <Breakdown title="Students by branch" rows={stats.byBranch} />
        <Breakdown title="Students by semester" rows={stats.bySemester.map((r) => ({ _id: `Sem ${r._id}`, count: r.count }))} />
      </div>

      <div className="grid sm:grid-cols-2 gap-4 mt-8">
        <Breakdown title="Resources by category" rows={stats.byType} />
        <div className="glass rounded-xl p-4">
          <h3 className="font-semibold text-sm mb-3">Top downloaded resources</h3>
          <div className="space-y-2">
            {top.length === 0 && <p className="text-slate-600 text-sm">No downloads yet.</p>}
            {top.map((item) => (
              <div key={item._id} className="flex items-center justify-between text-sm">
                <span className="text-slate-600 truncate">{item.title}</span>
                <span className="font-medium shrink-0 ml-2">{item.downloadCount}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ label, value }) {
  return (
    <div className="glass rounded-xl p-4">
      <span className="text-xs text-slate-500">{label}</span>
      <p className="font-display text-3xl font-bold mt-1">{value}</p>
    </div>
  );
}

function Breakdown({ title, rows }) {
  return (
    <div className="glass rounded-xl p-4">
      <h3 className="font-semibold text-sm mb-3">{title}</h3>
      <div className="space-y-2">
        {rows.length === 0 && <p className="text-slate-600 text-sm">No data yet.</p>}
        {rows.map((r) => (
          <div key={r._id} className="flex items-center justify-between text-sm">
            <span className="text-slate-600">{r._id}</span>
            <span className="font-medium">{r.count}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
