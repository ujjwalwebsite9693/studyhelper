import { useEffect, useState } from 'react';
import { NavLink, Outlet, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { studentApi } from '../api/axios';
import { getRandomWish } from '../constants/wishes';

export default function StudentLayout() {
  const { student, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [unread, setUnread] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [wish, setWish] = useState(() => getRandomWish());

  useEffect(() => {
    setWish(getRandomWish());
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!student) return;
    studentApi
      .get('/notice/unread-count')
      .then((res) => setUnread(res.data.count))
      .catch(() => {});
  }, [student]);

  const links = [
    { to: '/dashboard', label: '🏠 Dashboard', end: true },
    { to: '/section/notes', label: '📚 Notes' },
    { to: '/section/pyq', label: '📝 PYQs' },
    { to: '/section/syllabus', label: '📘 Syllabus' },
    { to: '/section/routine', label: '📅 Routine' },
    { to: '/result', label: '🎓 Result' },
    { to: '/notices', label: '🔔 Notices', badge: unread },
    { to: '/bookmarks', label: '⭐ Saved' },
    { to: '/profile', label: '👤 Profile' },
    { to: '/help', label: '❓ Help' },
  ];

  return (
    <div className="min-h-screen flex-1 md:flex bg-[#FAF7F2]">
      {/* Backdrop for auto-close on outside click (mobile) */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-30 bg-slate-900/40 backdrop-blur-xs md:hidden"
          onClick={() => setMenuOpen(false)}
        />
      )}

      <aside className="sticky top-0 z-40 bg-[#FAF7F2]/95 backdrop-blur-md md:bg-white/90 md:w-64 md:h-screen md:overflow-y-auto p-4 flex flex-col justify-between border-b md:border-b-0 md:border-r border-slate-200/80 shrink-0">
        <div>
          <div className="flex items-center justify-between mb-1 md:mb-3 px-1 gap-2">
            <div className="font-display font-bold text-lg text-slate-900 shrink-0">
              HUB<span className="text-gradient">STUDY</span>
              <span className="block text-[10px] tracking-widest text-brand-700 font-semibold">
                STUDENT PORTAL
              </span>
            </div>

            {student && (
              <div className="flex md:hidden items-center gap-2 bg-white border border-slate-200 rounded-full px-2.5 py-1 shadow-xs min-w-0">
                <img
                  src={student.dpUrl || `https://ui-avatars.com/api/?name=${encodeURIComponent(student.name)}&background=1d4ed8&color=fff`}
                  alt="profile"
                  className="h-6 w-6 rounded-full object-cover border border-blue-200 shrink-0"
                />
                <span className="text-[11px] font-semibold text-brand-700 truncate">
                  {student.branch} · Sem {student.semester}
                </span>
              </div>
            )}

            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label="Toggle menu"
              className="md:hidden p-2 rounded-xl border border-slate-200 bg-white text-slate-800 hover:bg-blue-50 transition shrink-0"
            >
              {menuOpen ? '✕' : '☰'}
            </button>
          </div>

          {student && (
            <div className="hidden md:flex px-2 mb-4 items-center gap-2.5">
              <img
                src={student.dpUrl || `https://ui-avatars.com/api/?name=${encodeURIComponent(student.name)}&background=1d4ed8&color=fff`}
                alt="profile"
                className="h-9 w-9 rounded-full object-cover border border-blue-200 shrink-0"
              />
              <div className="min-w-0">
                <p className="text-xs font-bold text-slate-900 truncate">{student.name}</p>
                <p className="text-[11px] text-brand-700 font-semibold">
                  {student.branch} · Sem {student.semester}
                </p>
              </div>
            </div>
          )}

          <nav className={`${menuOpen ? 'flex' : 'hidden'} md:flex flex-col gap-1.5 mt-3 md:mt-0`}>
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.end}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `px-3 py-2 rounded-xl text-sm font-medium transition flex items-center justify-between ${
                    isActive
                      ? 'bg-brand-600 text-white shadow-sm'
                      : 'text-slate-700 hover:bg-blue-50 hover:text-brand-700'
                  }`
                }
              >
                <span>{l.label}</span>
                {l.badge > 0 && (
                  <span className="ml-2 bg-red-500 text-white text-[10px] font-bold rounded-full px-1.5 py-0.5">
                    {l.badge > 9 ? '9+' : l.badge}
                  </span>
                )}
              </NavLink>
            ))}
            <button
              onClick={() => { setMenuOpen(false); logout(); navigate('/login'); }}
              className="md:hidden text-left text-sm px-3 py-2 rounded-xl border border-red-200 bg-red-50 text-red-600 font-medium mt-1"
            >
              Logout
            </button>
          </nav>
        </div>

        <button
          onClick={() => { logout(); navigate('/login'); }}
          className="hidden md:block text-sm px-3 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-700 hover:bg-red-50 hover:text-red-600 font-medium transition mt-4"
        >
          Logout
        </button>
      </aside>

      <main className="flex-1 p-4 sm:p-6 overflow-x-hidden">
        <div className="mb-4 px-4 py-2.5 rounded-2xl bg-gradient-to-r from-blue-50 to-sky-50 border border-blue-200/80 flex items-center justify-between gap-2 text-xs sm:text-sm font-medium text-brand-800">
          <span>✨ {wish}</span>
        </div>
        <Outlet />
      </main>
    </div>
  );
}
