import { useState, useEffect } from 'react';
import { NavLink, useNavigate, useLocation, Outlet } from 'react-router-dom';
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
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex-1 md:flex bg-[#FAF7F2]">
      {menuOpen && (
        <div
          className="fixed inset-0 z-30 bg-slate-900/40 backdrop-blur-xs md:hidden"
          onClick={() => setMenuOpen(false)}
        />
      )}

      <aside className="sticky top-0 z-40 bg-[#FAF7F2]/95 backdrop-blur-md md:bg-white/90 md:w-64 md:h-screen md:overflow-y-auto p-4 flex flex-col justify-between border-b md:border-b-0 md:border-r border-slate-200/80 shrink-0">
        <div>
          <div className="flex items-center justify-between mb-1 md:mb-3 px-1">
            <div className="font-display font-bold text-lg text-slate-900">
              HUB<span className="text-gradient">STUDY</span>
              <span className="block text-[10px] tracking-widest text-brand-700 font-semibold">ADMIN PANEL</span>
            </div>
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label="Toggle menu"
              className="md:hidden p-2 rounded-xl border border-slate-200 bg-white text-slate-800 hover:bg-blue-50 transition"
            >
              {menuOpen ? '✕' : '☰'}
            </button>
          </div>
          {username && (
            <p className="hidden md:block px-2 mb-4 text-xs text-slate-600 truncate">
              {username} · <span className={isSuperAdmin ? 'text-amber-700 font-semibold' : 'text-brand-700 font-medium'}>{role === 'superadmin' ? 'Super Admin' : 'Admin'}</span>
            </p>
          )}
          <nav className={`${menuOpen ? 'flex' : 'hidden'} md:flex flex-col gap-1.5 mt-3 md:mt-0`}>
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.end}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `px-3 py-2 rounded-xl text-sm font-medium transition ${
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
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `px-3 py-2 rounded-xl text-sm font-medium transition ${
                    isActive
                      ? 'bg-amber-500 text-white shadow-sm'
                      : 'text-amber-700 hover:bg-amber-50'
                  }`
                }
              >
                👑 Manage Admins
              </NavLink>
            )}
            <button
              onClick={() => { setMenuOpen(false); logout(); navigate('/admin/login'); }}
              className="md:hidden text-left text-sm px-3 py-2 rounded-xl border border-red-200 bg-red-50 text-red-600 font-medium mt-1"
            >
              Logout
            </button>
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
