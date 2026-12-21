import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { studentApi } from '../api/axios';

export default function Navbar() {
  const { student, logout } = useAuth();
  const navigate = useNavigate();
  const [unread, setUnread] = useState(0);

  useEffect(() => {
    if (!student) return;
    studentApi.get('/notice/unread-count').then((res) => setUnread(res.data.count)).catch(() => {});
  }, [student]);

  return (
    <header className="sticky top-0 z-40 bg-[#FAF7F2]/95 backdrop-blur-md border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        <div className="flex items-center gap-6">
          <Link to="/dashboard" className="font-display font-extrabold text-lg tracking-tight text-slate-900">
            HUB<span className="text-gradient">STUDY</span>
          </Link>
          {student && (
            <nav className="hidden md:flex items-center gap-1.5 text-sm font-medium">
              <Link to="/dashboard" className="px-3 py-1.5 rounded-lg text-slate-700 hover:text-brand-700 hover:bg-blue-50 transition">Dashboard</Link>
              <Link to="/section/syllabus" className="px-3 py-1.5 rounded-lg text-slate-700 hover:text-brand-700 hover:bg-blue-50 transition">Syllabus</Link>
              <Link to="/result" className="px-3 py-1.5 rounded-lg text-slate-700 hover:text-brand-700 hover:bg-blue-50 transition">Result</Link>
              <Link to="/bookmarks" className="px-3 py-1.5 rounded-lg text-slate-700 hover:text-brand-700 hover:bg-blue-50 transition">Saved</Link>
            </nav>
          )}
        </div>
        <div className="flex items-center gap-3">
          {student && (
            <>
              <span className="hidden sm:inline-block text-xs font-semibold px-2.5 py-1 rounded-full bg-blue-100 text-brand-700">
                {student.branch} · Sem {student.semester}
              </span>
              <Link to="/notices" className="relative p-1.5 rounded-lg hover:bg-blue-50 transition" title="Notices">
                <span className="text-lg">🔔</span>
                {unread > 0 && (
                  <span className="absolute top-0.5 right-0.5 bg-red-500 text-white text-[10px] font-bold rounded-full h-4 w-4 flex items-center justify-center">
                    {unread > 9 ? '9+' : unread}
                  </span>
                )}
              </Link>
              <Link to="/help" title="Help & Support" className="p-1.5 rounded-lg hover:bg-blue-50 transition text-lg">❓</Link>
              <Link to="/profile" className="flex items-center gap-2" title="My Profile">
                <img
                  src={student.dpUrl || `https://ui-avatars.com/api/?name=${encodeURIComponent(student.name)}&background=1d4ed8&color=fff`}
                  alt="profile"
                  className="h-9 w-9 rounded-full object-cover border-2 border-blue-200"
                />
              </Link>
              <button
                onClick={() => { logout(); navigate('/login'); }}
                className="text-xs font-semibold px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-slate-700 hover:bg-red-50 hover:text-red-600 transition"
              >
                Logout
              </button>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
