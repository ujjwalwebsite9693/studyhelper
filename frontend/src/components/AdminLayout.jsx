import { NavLink, useNavigate, Outlet } from 'react-router-dom';
import { useAdminAuth } from '../context/AdminAuthContext';

const links = [
  { to: '/admin', label: '📊 Overview', end: true },
  { to: '/admin/content', label: '📚 Content' },
  { to: '/admin/documents', label: '📄 Documents' },
  { to: '/admin/subject-guides', label: '📖 Subject Syllabus' },
  { to: '/admin/students', label: '🎓 Students' },
  { to: '/admin/notices', label: '📢 Notices' },
  { to: '/admin/reports', label: '🚩 Reports' },
  { to: '/admin/team', label: '👥 Team' },
  { to: '/admin/faq', label: '❓ Help & FAQ' },
  { to: '/admin/logs', label: '📜 Activity Log' },
];

export default function AdminLayout() {
  const { logout, username, role, isSuperAdmin } = useAdminAuth();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex-1 md:flex bg-[#FAF7F2]">
      <aside className="glass md:w-64 md:sticky md:top-0 md:h-screen md:overflow-y-auto p-4 flex flex-col justify-between border-b md:border-b-0 md:border-r border-slate-200/80 shrink-0">
        <div>
          <div className="flex items-center justify-between mb-3 px-2">
            <div className="font-display font-bold text-lg text-slate-900">
              HUB<span className="text-gradient">STUDY</span>
              <span className="block text-[10px] tracking-widest text-brand-700 font-semibold">ADMIN PANEL</span>
            </div>
            <button
              onClick={() => { logout(); navigate('/admin/login'); }}
              className="md:hidden text-xs px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-red-50 hover:text-red-600 transition"
            >
              Logout
            </button>
          </div>
          {username && (
            <p className="px-2 mb-4 text-xs text-slate-600 truncate">
              {username} · <span className={isSuperAdmin ? 'text-amber-700 font-semibold' : 'text-brand-700 font-medium'}>{role === 'superadmin' ? 'Super Admin' : 'Admin'}</span>
            </p>
          )}
          <nav className="flex md:flex-col gap-1.5 overflow-x-auto pb-2 md:pb-0">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.end}
                className={({ isActive }) =>
                  `whitespace-nowrap px-3 py-2 rounded-xl text-sm font-medium transition ${
                    isActive
                      ? 'bg-brand-600 text-white shadow-sm'
                      : 'text-slate-700 hover:bg-blue-50 hover:text-brand-700'
                  }`
                }
              >
                {l.label}
              </NavLink>
            ))}
            {isSuperAdmin && (
              <NavLink
                to="/admin/manage-admins"
                className={({ isActive }) =>
                  `whitespace-nowrap px-3 py-2 rounded-xl text-sm font-medium transition ${
                    isActive
                      ? 'bg-amber-500 text-white shadow-sm'
                      : 'text-amber-700 hover:bg-amber-50'
                  }`
                }
              >
                👑 Manage Admins
              </NavLink>
            )}
          </nav>
        </div>
        <button
          onClick={() => { logout(); navigate('/admin/login'); }}
          className="hidden md:block text-sm px-3 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-700 hover:bg-red-50 hover:text-red-600 font-medium transition mt-4"
        >
          Logout
        </button>
      </aside>
      <main className="flex-1 p-4 sm:p-8 overflow-x-hidden">
        <Outlet />
      </main>
    </div>
  );
}
