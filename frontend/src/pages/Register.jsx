import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { studentApi } from '../api/axios';
import { useAuth } from '../context/AuthContext';
import { BRANCHES, SEMESTERS } from '../constants/contentTypes';
import PublicHeader from '../components/PublicHeader';
import { isValidName, isValidRegNo, isLikelyRealEmail, REGNO_LENGTH } from '../utils/validators';

const empty = {
  name: '', boardRegNo: '', branch: 'CSE', semester: 1,
  boardEmail: '', password: '', confirmPassword: '',
};

export default function Register() {
  const [form, setForm] = useState(empty);
  const [submitting, setSubmitting] = useState(false);
  const { loginSuccess } = useAuth();
  const navigate = useNavigate();

  function update(key, value) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  function handleNameChange(e) {
    update('name', e.target.value.replace(/[^A-Za-z\s.'-]/g, ''));
  }
  function handleRegNoChange(e) {
    update('boardRegNo', e.target.value.replace(/\D/g, '').slice(0, REGNO_LENGTH));
  }

  async function handleSubmit(e) {
    e.preventDefault();

    if (!isValidName(form.name)) {
      toast.error('Name should only contain letters');
      return;
    }
    if (!isValidRegNo(form.boardRegNo)) {
      toast.error(`Board Registration No. must be exactly ${REGNO_LENGTH} digits`);
      return;
    }
    if (!isLikelyRealEmail(form.boardEmail)) {
      toast.error('Please enter a valid email address');
      return;
    }
    if (form.password.length < 6) {
      toast.error('Password must be at least 6 characters');
      return;
    }
    if (form.password !== form.confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }

    setSubmitting(true);
    try {
      const res = await studentApi.post('/auth/register', {
        name: form.name.trim(),
        boardRegNo: form.boardRegNo.trim(),
        branch: form.branch,
        semester: Number(form.semester),
        boardEmail: form.boardEmail.trim(),
        password: form.password,
      });
      loginSuccess(res.data.token, res.data.student);
      toast.success('Account created! Welcome to HUB STUDY.');
      navigate('/dashboard');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7F2]">
      <PublicHeader />

      <div className="flex-1 flex items-center justify-center px-4 py-10">
        <div className="w-full max-w-5xl rounded-3xl overflow-hidden shadow-2xl border border-blue-200/80 bg-white grid grid-cols-1 lg:grid-cols-12">
          {/* Left Royal Blue Showcase Panel */}
          <div className="lg:col-span-4 bg-gradient-to-br from-blue-700 via-blue-800 to-indigo-900 text-white p-7 sm:p-8 flex flex-col justify-between">
            <div>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider px-3 py-1 rounded-full bg-white/15 border border-white/20 text-blue-50">
                🚀 30-Sec Free Signup
              </span>
              <h2 className="font-display text-3xl font-extrabold mt-5 leading-tight text-white">
                Join HUB STUDY Today
              </h2>
              <p className="text-sm text-blue-100/90 mt-3 leading-relaxed">
                Create your free student account once and get everything filtered to your branch &amp; semester automatically.
              </p>
            </div>

            <ul className="mt-8 space-y-3 text-xs text-blue-50">
              <li className="flex items-center gap-2.5 bg-white/10 rounded-xl px-3.5 py-2.5 border border-white/10">
                <span>✓</span>
                <span>100% Free Forever — Zero Fees</span>
              </li>
              <li className="flex items-center gap-2.5 bg-white/10 rounded-xl px-3.5 py-2.5 border border-white/10">
                <span>✓</span>
                <span>Notes, PYQs &amp; Class Routines</span>
              </li>
              <li className="flex items-center gap-2.5 bg-white/10 rounded-xl px-3.5 py-2.5 border border-white/10">
                <span>✓</span>
                <span>Instant SBTE Result Downloader</span>
              </li>
            </ul>
          </div>

          {/* Right Form Panel */}
          <div className="lg:col-span-8 p-6 sm:p-9 bg-[#FAF7F2]/60">
            <div className="mb-6">
              <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
                Create Student <span className="text-gradient">Account</span>
              </h1>
              <p className="text-slate-600 text-sm mt-1">
                Fill in your academic details below to unlock your personalized dashboard.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={handleNameChange}
                    placeholder="e.g. Ujjwal Mehta"
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-900 placeholder-slate-400 focus:outline-none focus:border-brand-600 focus:ring-2 focus:ring-blue-100 transition"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                    Board Reg. No. ({REGNO_LENGTH} digits)
                  </label>
                  <input
                    type="text"
                    required
                    inputMode="numeric"
                    value={form.boardRegNo}
                    onChange={handleRegNoChange}
                    placeholder="e.g. 2510101234"
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-900 placeholder-slate-400 focus:outline-none focus:border-brand-600 focus:ring-2 focus:ring-blue-100 transition"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                    Branch
                  </label>
                  <select
                    value={form.branch}
                    onChange={(e) => update('branch', e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-900 focus:outline-none focus:border-brand-600 focus:ring-2 focus:ring-blue-100 transition"
                  >
                    {BRANCHES.map((b) => (
                      <option key={b} value={b}>{b} Engineering</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                    Current Semester
                  </label>
                  <select
                    value={form.semester}
                    onChange={(e) => update('semester', Number(e.target.value))}
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-900 focus:outline-none focus:border-brand-600 focus:ring-2 focus:ring-blue-100 transition"
                  >
                    {SEMESTERS.map((s) => (
                      <option key={s} value={s}>Semester {s}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                  Board Email
                </label>
                <input
                  type="email"
                  required
                  value={form.boardEmail}
                  onChange={(e) => update('boardEmail', e.target.value)}
                  placeholder="you@example.com"
                  className="w-full px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-900 placeholder-slate-400 focus:outline-none focus:border-brand-600 focus:ring-2 focus:ring-blue-100 transition"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                    Password
                  </label>
                  <input
                    type="password"
                    required
                    value={form.password}
                    onChange={(e) => update('password', e.target.value)}
                    placeholder="Min. 6 characters"
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-900 placeholder-slate-400 focus:outline-none focus:border-brand-600 focus:ring-2 focus:ring-blue-100 transition"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                    Confirm Password
                  </label>
                  <input
                    type="password"
                    required
                    value={form.confirmPassword}
                    onChange={(e) => update('confirmPassword', e.target.value)}
                    placeholder="Re-enter password"
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-900 placeholder-slate-400 focus:outline-none focus:border-brand-600 focus:ring-2 focus:ring-blue-100 transition"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3.5 rounded-xl btn-primary font-semibold text-sm shadow-md hover:opacity-95 transition disabled:opacity-50 cursor-pointer mt-2"
              >
                {submitting ? 'Creating Account...' : 'Create Free Account →'}
              </button>
            </form>

            <div className="mt-6 pt-5 border-t border-slate-200/80 flex flex-col sm:flex-row items-center justify-between gap-2 text-sm text-slate-600">
              <span>Already have an account?</span>
              <Link to="/login" className="text-brand-700 font-semibold hover:underline">
                Log in here →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
