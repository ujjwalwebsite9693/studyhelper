import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { adminApi } from '../../api/axios';
import { useAdminAuth } from '../../context/AdminAuthContext';
import AuthHeader from '../../components/AuthHeader';

export default function AdminLogin() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const { loginSuccess } = useAdminAuth();
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await adminApi.post('/admin/login', { username, password });
      loginSuccess(res.data.token, res.data.role, res.data.username);
      navigate('/admin');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Login failed');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7F2]">
      <AuthHeader />

      <div className="flex-1 flex items-center justify-center px-4 py-10">
        <div className="w-full max-w-4xl rounded-3xl overflow-hidden shadow-2xl border border-blue-200/80 bg-white grid grid-cols-1 md:grid-cols-12">
          {/* Left Royal Blue Admin Showcase Panel */}
          <div className="md:col-span-5 bg-gradient-to-br from-blue-700 via-blue-800 to-indigo-900 text-white p-7 sm:p-9 flex flex-col justify-between">
            <div>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider px-3 py-1 rounded-full bg-white/15 border border-white/20 text-blue-50">
                🔐 Admin Portal
              </span>
              <h2 className="font-display text-3xl font-extrabold mt-5 leading-tight text-white">
                HUB STUDY Control Center
              </h2>
              <p className="text-sm text-blue-100/90 mt-3 leading-relaxed">
                Manage semester notes, syllabus PDFs, notices, student accounts, and platform resources.
              </p>
            </div>

            <div className="mt-8 space-y-2.5 text-xs text-blue-50">
              <div className="flex items-center gap-2.5 bg-white/10 rounded-xl px-3.5 py-2.5 border border-white/10">
                <span>🛡️</span>
                <span>Role-Based Secure Access</span>
              </div>
              <div className="flex items-center gap-2.5 bg-white/10 rounded-xl px-3.5 py-2.5 border border-white/10">
                <span>⚙️</span>
                <span>Instant Live Content Updates</span>
              </div>
            </div>
          </div>

          {/* Right Cream/White Form Panel */}
          <div className="md:col-span-7 p-7 sm:p-10 bg-[#FAF7F2]/60 flex flex-col justify-center">
            <div className="mb-6">
              <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
                Admin <span className="text-gradient">Sign in</span>
              </h1>
              <p className="text-slate-600 text-sm mt-1">
                Enter your administrator username and password.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                  Admin Username
                </label>
                <input
                  required
                  placeholder="Enter username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 text-slate-900 placeholder-slate-400 focus:outline-none focus:border-brand-600 focus:ring-2 focus:ring-blue-100 transition"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                  Password
                </label>
                <input
                  required
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 text-slate-900 placeholder-slate-400 focus:outline-none focus:border-brand-600 focus:ring-2 focus:ring-blue-100 transition"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3.5 rounded-xl btn-primary font-semibold text-sm shadow-md hover:opacity-95 transition disabled:opacity-50 cursor-pointer mt-2"
              >
                {submitting ? 'Logging in…' : 'Log in to Admin Panel →'}
              </button>
            </form>

            <div className="mt-6 pt-5 border-t border-slate-200/80 flex items-center justify-between text-sm text-slate-600">
              <span>Not an admin?</span>
              <Link to="/login" className="text-brand-700 font-semibold hover:underline">
                ← Back to Student Login
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
