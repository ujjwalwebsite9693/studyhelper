import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { studentApi } from '../api/axios';
import { useAuth } from '../context/AuthContext';
import PublicHeader from '../components/PublicHeader';

export default function Login() {
  const [boardEmail, setBoardEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const { loginSuccess } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await studentApi.post('/auth/login', { boardEmail, password });
      loginSuccess(res.data.token, res.data.student);
      if (res.data.firstLogin) {
        toast.success('Welcome! Please complete your profile.');
        navigate('/profile', { state: { firstLogin: true } });
      } else {
        toast.success(`Welcome back, ${res.data.student.name.split(' ')[0]}!`);
        navigate('/dashboard');
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Login failed. Please try again.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7F2]">
      <PublicHeader />

      <div className="flex-1 flex items-center justify-center px-4 py-10">
        <div className="w-full max-w-4xl rounded-3xl overflow-hidden shadow-2xl border border-blue-200/80 bg-white grid grid-cols-1 md:grid-cols-12">
          {/* Left Royal Blue Showcase Panel */}
          <div className="md:col-span-5 bg-gradient-to-br from-blue-700 via-blue-800 to-indigo-900 text-white p-7 sm:p-9 flex flex-col justify-between relative overflow-hidden">
            <div className="relative z-10">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider px-3 py-1 rounded-full bg-white/15 border border-white/20 text-blue-50">
                🎓 Student Portal
              </span>
              <h2 className="font-display text-3xl font-extrabold mt-5 leading-tight text-white">
                Welcome Back to HUB STUDY
              </h2>
              <p className="text-sm text-blue-100/90 mt-3 leading-relaxed">
                Access your semester notes, 5-year solved PYQs, live MCQ quizzes, and instant SBTE results.
              </p>
            </div>

            <div className="relative z-10 mt-8 space-y-2.5 text-xs text-blue-50">
              <div className="flex items-center gap-2.5 bg-white/10 rounded-xl px-3.5 py-2.5 border border-white/10">
                <span>📚</span>
                <span>CSE &amp; IT · Semester 1 to 6</span>
              </div>
              <div className="flex items-center gap-2.5 bg-white/10 rounded-xl px-3.5 py-2.5 border border-white/10">
                <span>⚡</span>
                <span>1-Click Marksheet PDF Download</span>
              </div>
            </div>
          </div>

          {/* Right Cream/White Form Panel */}
          <div className="md:col-span-7 p-7 sm:p-10 bg-[#FAF7F2]/60 flex flex-col justify-center">
            <div className="mb-6">
              <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
                Sign in to your <span className="text-gradient">account</span>
              </h1>
              <p className="text-slate-600 text-sm mt-1">
                Enter your board registered email and password.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                  Board Email
                </label>
                <input
                  type="email"
                  required
                  value={boardEmail}
                  onChange={(e) => setBoardEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 text-slate-900 placeholder-slate-400 focus:outline-none focus:border-brand-600 focus:ring-2 focus:ring-blue-100 transition"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                  Password
                </label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 text-slate-900 placeholder-slate-400 focus:outline-none focus:border-brand-600 focus:ring-2 focus:ring-blue-100 transition"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3.5 rounded-xl btn-primary font-semibold text-sm shadow-md hover:opacity-95 transition disabled:opacity-50 cursor-pointer mt-2"
              >
                {submitting ? 'Signing in...' : 'Log in to Dashboard →'}
              </button>
            </form>

            <div className="mt-6 pt-5 border-t border-slate-200/80 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm">
              <Link to="/admin/login" className="text-slate-600 hover:text-brand-700 font-medium transition">
                🔐 Admin? Login here →
              </Link>
              <Link to="/register" className="text-brand-700 font-semibold hover:underline">
                New user? Create account →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
