import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { DISCLAIMER } from '../constants/disclaimer';

export default function DisclaimerModal() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try {
      const seen = sessionStorage.getItem('hubstudy_disclaimer_seen');
      if (!seen) setOpen(true);
    } catch {
      setOpen(true);
    }
  }, []);

  const handleClose = () => {
    try {
      sessionStorage.setItem('hubstudy_disclaimer_seen', '1');
    } catch {
      // ignore storage errors
    }
    setOpen(false);
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fadeIn"
      role="dialog"
      aria-modal="true"
      aria-labelledby="disclaimer-title"
    >
      <div className="relative w-full max-w-2xl rounded-3xl overflow-hidden shadow-2xl border border-blue-200/80 bg-[#FAF7F2] grid grid-cols-1 md:grid-cols-12">
        {/* Close Button */}
        <button
          onClick={handleClose}
          aria-label="Close disclaimer"
          className="absolute top-3.5 right-3.5 z-10 w-8 h-8 rounded-full bg-white/90 border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-white flex items-center justify-center text-sm font-bold shadow-sm transition"
        >
          ✕
        </button>

        {/* Left Royal Blue Accent Panel */}
        <div className="md:col-span-5 bg-gradient-to-br from-blue-700 via-blue-800 to-indigo-900 text-white p-6 sm:p-7 flex flex-col justify-between">
          <div>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-white/15 border border-white/20 text-blue-50">
              <span>🎓</span> Student Initiative
            </span>
            <h2 id="disclaimer-title" className="font-display text-2xl font-extrabold mt-4 leading-snug text-white">
              Welcome to HUB STUDY
            </h2>
            <p className="text-xs text-blue-100/90 mt-2 leading-relaxed">
              Quick transparency note before you explore notes, guides &amp; results.
            </p>
          </div>

          <ul className="mt-6 space-y-2.5 text-xs text-blue-50">
            <li className="flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-white/15 flex items-center justify-center text-[11px]">✓</span>
              <span>100% Free Educational Portal</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-white/15 flex items-center justify-center text-[11px]">✓</span>
              <span>CSE &amp; IT (Semester 1 to 6)</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-white/15 flex items-center justify-center text-[11px]">✓</span>
              <span>Independent, Non-Govt Site</span>
            </li>
          </ul>
        </div>

        {/* Right Cream Content Panel */}
        <div className="md:col-span-7 p-6 sm:p-7 flex flex-col justify-between bg-[#FAF7F2]">
          <div className="space-y-4">
            <div className="bg-white rounded-2xl p-4 border border-slate-200/90 shadow-sm">
              <p className="text-sm text-slate-800 leading-relaxed">
                <strong className="text-slate-900">HUB STUDY</strong> is developed by{' '}
                <strong className="text-brand-700">{DISCLAIMER.developerName}</strong>, a CSE Diploma
                student (2025–2028) at Government Polytechnic Gaya.
              </p>
              <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                This is an independent student-run platform for organized notes, PYQs, and tools —{' '}
                <strong className="text-slate-800">not an official government portal</strong>.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <a
                href={DISCLAIMER.collegeUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 hover:border-brand-400 transition group"
              >
                <div className="min-w-0">
                  <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">Official College</div>
                  <div className="text-xs font-bold text-slate-900 truncate">gpgaya.org</div>
                </div>
                <span className="text-brand-600 text-sm group-hover:translate-x-0.5 transition">↗</span>
              </a>

              <Link
                to="/developer"
                onClick={handleClose}
                className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 hover:border-brand-400 transition group"
              >
                <div className="min-w-0">
                  <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">Lead Developer</div>
                  <div className="text-xs font-bold text-brand-700 truncate">{DISCLAIMER.developerName}</div>
                </div>
                <span className="text-brand-600 text-sm group-hover:translate-x-0.5 transition">→</span>
              </Link>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="text-[11px] text-slate-500">
              Support:{' '}
              <a href="mailto:ujjwalmehta.in@gmail.com" className="text-brand-700 font-medium hover:underline">
                ujjwalmehta.in@gmail.com
              </a>
            </div>
            <button
              onClick={handleClose}
              className="px-5 py-2.5 rounded-xl btn-primary text-sm font-semibold shadow-md hover:opacity-95 transition cursor-pointer"
            >
              Continue to HUB STUDY →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
