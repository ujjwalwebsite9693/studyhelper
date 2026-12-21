import { useState } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { studentApi } from '../api/axios';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import { SEMESTERS } from '../constants/contentTypes';

export default function Result() {
  const { student } = useAuth();
  const [semester, setSemester] = useState(student?.semester || 1);
  const [status, setStatus] = useState('idle'); // idle | loading | not-available
  const [error, setError] = useState('');

  async function handleDownload() {
    setStatus('loading');
    setError('');
    try {
      const res = await studentApi.get('/result/download', {
        params: { semester },
        responseType: 'blob',
      });

      // The backend responds with JSON (not a PDF blob) when the result
      // isn't published yet — detect that here.
      if (res.headers['content-type']?.includes('application/json')) {
        const text = await res.data.text();
        const parsed = JSON.parse(text);
        if (!parsed.available) {
          setStatus('not-available');
          return;
        }
      }

      const url = window.URL.createObjectURL(new Blob([res.data], { type: 'application/pdf' }));
      const a = document.createElement('a');
      a.href = url;
      a.download = `result-semester-${semester}.pdf`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url);
      setStatus('idle');
      toast.success('Result downloaded');
    } catch (err) {
      setError('Something went wrong. Please try again in a moment.');
      setStatus('idle');
    }
  }

  return (
    <div className="flex-1">
      <Navbar />
      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-4 space-y-6">
        <div className="rounded-3xl bg-gradient-to-r from-blue-700 via-blue-800 to-indigo-900 text-white p-6 sm:p-8 shadow-lg">
          <span className="inline-block text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-white/15 border border-white/20 text-blue-50 mb-2">
            SBTE Bihar · Instant PDF
          </span>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-white">🎓 Download Result</h1>
          <p className="text-blue-100/90 text-sm mt-1">
            Select your semester and download your official marksheet PDF in 1 click.
          </p>
        </div>

        <div className="glass rounded-2xl p-6 border-t-4 border-t-brand-600">
          <label className="block mb-4">
            <span className="text-xs text-slate-600 mb-1 block">Semester</span>
            <select
              value={semester}
              onChange={(e) => { setSemester(Number(e.target.value)); setStatus('idle'); }}
              className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-brand-400"
            >
              {SEMESTERS.map((s) => <option key={s} value={s}>Semester {s}</option>)}
            </select>
          </label>

          <button
            onClick={handleDownload}
            disabled={status === 'loading'}
            className="w-full btn-primary rounded-xl py-3 font-semibold hover:opacity-90 transition disabled:opacity-50"
          >
            {status === 'loading' ? 'Checking…' : 'Download Result'}
          </button>

          {status === 'not-available' && (
            <div className="mt-4 rounded-lg border border-amber-400/30 bg-amber-400/10 text-amber-200 text-sm px-4 py-3 text-center">
              Result not published yet. Please check back later.
            </div>
          )}
          {error && (
            <div className="mt-4 rounded-lg border border-red-400/30 bg-red-400/10 text-red-200 text-sm px-4 py-3 text-center">
              {error}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
