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
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md animate-fadeIn"
      role="dialog"
      aria-modal="true"
      aria-labelledby="disclaimer-title"
    >
      <div className="relative w-full max-w-lg rounded-[2rem] bg-[#FAF7F2] border-2 border-blue-200 shadow-2xl p-6 sm:p-8 pt-12 text-center">
        {/* Floating Top Badge */}
        <div className="absolute -top-7 left-1/2 -translate-x-1/2 w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-600 to-sky-500 shadow-lg flex items-center justify-center text-2xl text-white border-4 border-[#FAF7F2]">
          🎓
        </div>

        {/* Close X */}
        <button
          onClick={handleClose}
          aria-label="Close disclaimer"
          className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white border border-slate-200 text-slate-500 hover:text-slate-900 flex items-center justify-center text-xs font-bold transition"
        >
          ✕
        </button>

        {/* Title & Pill Strip */}
        <h2 id="disclaimer-title" className="font-display text-2xl font-extrabold text-slate-900">
          Welcome to <span className="text-gradient">HUB STUDY</span>
        </h2>
        <div className="flex flex-wrap items-center justify-center gap-2 mt-3">
          <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-blue-100 text-brand-700">100% Free</span>
          <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-sky-100 text-sky-700">CSE &amp; IT (Sem 1–6)</span>
          <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-amber-100 text-amber-800">Student-Run Portal</span>
        </div>

        {/* Crisp Checklist Card */}
        <div className="mt-5 bg-white rounded-2xl p-4 sm:p-5 border border-slate-200/90 text-left space-y-2.5 shadow-sm">
          <div className="flex items-start gap-2.5 text-sm text-slate-700">
            <span className="text-brand-600 font-bold mt-0.5">•</span>
            <span>
              Built by <strong className="text-slate-900">{DISCLAIMER.developerName}</strong> (CSE, GP Gaya) to organize notes, PYQs, syllabus &amp; results.
            </span>
          </div>
          <div className="flex items-start gap-2.5 text-sm text-slate-700">
            <span className="text-brand-600 font-bold mt-0.5">•</span>
            <span>
              <strong className="text-slate-900">Not a government site:</strong> Independent educational initiative for SBTE Bihar students.
            </span>
          </div>
          <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-xs">
            <a href={DISCLAIMER.collegeUrl} target="_blank" rel="noreferrer" className="text-slate-600 hover:text-brand-700 font-medium">
              🏛️ gpgaya.org ↗
            </a>
            <a href="mailto:ujjwalmehta.in@gmail.com" className="text-brand-700 font-medium hover:underline">
              ✉️ ujjwalmehta.in@gmail.com
            </a>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-6 flex flex-col sm:flex-row gap-3">
          <Link
            to="/developer"
            onClick={handleClose}
            className="flex-1 py-2.5 px-4 rounded-xl bg-white border border-slate-200 text-slate-800 text-sm font-semibold hover:bg-blue-50 transition"
          >
            👨‍💻 Developer Profile
          </Link>
          <button
            onClick={handleClose}
            className="flex-1 py-2.5 px-4 rounded-xl btn-primary text-sm font-semibold shadow-md hover:opacity-95 transition cursor-pointer"
          >
            Let&apos;s Start →
          </button>
        </div>
      </div>
    </div>
  );
}
