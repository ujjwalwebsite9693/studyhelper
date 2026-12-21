import { Link } from 'react-router-dom';
import PublicHeader from '../components/PublicHeader';

export default function About() {
  const features = [
    {
      icon: '📚',
      title: 'Semester-Wise Notes & PYQs',
      points: [
        'Verified handwritten & typed notes for CSE & IT (Sem 1 to Sem 6).',
        'Last 5+ years solved SBTE Bihar Previous Year Question papers.',
        'Updated class routines, syllabus PDFs, and practical manuals.',
      ],
    },
    {
      icon: '🎯',
      title: 'Interactive Subject Guides',
      points: [
        '10+ core subjects broken down into easy chapter-wise units.',
        'Clear code examples, diagrams, and VVI exam questions.',
        'Designed for quick revision before mid-terms and semester finals.',
      ],
    },
    {
      icon: '✅',
      title: 'Live 20-Mark MCQ Quiz System',
      points: [
        'Practice SBTE objective questions with instant Green/Red feedback.',
        'Detailed explanation for every answer to build strong concepts.',
        'Unlimited free attempts to help you score 20/20 in objectives.',
      ],
    },
    {
      icon: '🎓',
      title: 'Instant SBTE Result & SGPA Tools',
      points: [
        'Check semester results fast without government server crashes.',
        '1-click high-resolution PDF marksheet download.',
        'Built-in SBTE SGPA to Percentage Calculator: (SGPA - 0.75) × 10.',
      ],
    },
  ];

  const advantages = [
    '100% Free Forever — Zero subscriptions, zero hidden charges for students.',
    'All-in-One Platform — No more searching scattered WhatsApp groups or expired links.',
    'Mobile-First & Lightweight — Works smoothly on any 4G/5G smartphone browser.',
    'Built by a GP Gaya Student — Tailored specifically to the SBTE Bihar syllabus & exam pattern.',
    '24/7 Smart Study Assistant — Instant help to find notes, routines, or guides.',
    'Direct Community Support — Connect via WhatsApp & Telegram for quick academic help.',
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7F2]">
      <PublicHeader />

      {/* Hero Section */}
      <section className="pt-14 pb-10 px-4 text-center max-w-4xl mx-auto">
        <span className="inline-block text-xs font-semibold px-3 py-1 rounded-full bg-blue-100 border border-blue-200 text-brand-700 mb-4">
          About HUB STUDY
        </span>
        <h1 className="text-4xl md:text-5xl font-display font-extrabold text-slate-900 mb-4">
          Built for <span className="text-gradient">Diploma Engineers</span>
        </h1>
        <p className="text-base md:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
          HUB STUDY (hubstudy.online) is a student-first academic platform created to make
          semester preparation simple, organized, and stress-free for CSE &amp; IT students.
        </p>
      </section>

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 pb-16 space-y-10">
        {/* Point-wise Overview */}
        <section className="glass rounded-2xl p-6 sm:p-8">
          <h2 className="text-2xl font-display font-bold text-slate-900 mb-4 flex items-center gap-2">
            <span>🚀</span> Why HUB STUDY Exists
          </h2>
          <ul className="space-y-3 text-slate-700 text-sm sm:text-base">
            <li className="flex items-start gap-3">
              <span className="text-brand-600 font-bold mt-0.5">•</span>
              <span><strong>The Problem:</strong> Diploma students often waste hours searching for authentic notes, solved PYQs, and syllabus updates across messy WhatsApp groups.</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-brand-600 font-bold mt-0.5">•</span>
              <span><strong>The Solution:</strong> HUB STUDY brings every study resource, interactive guide, quiz, and result tool into one clean, easy-to-use portal.</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-brand-600 font-bold mt-0.5">•</span>
              <span><strong>Our Mission:</strong> Empower every polytechnic student to score 8.5+ CGPA with zero financial barriers.</span>
            </li>
          </ul>
        </section>

        {/* Key Features (Point-wise) */}
        <section>
          <h2 className="text-2xl font-display font-bold text-slate-900 mb-6 text-center">
            Key Platform Features
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {features.map((f) => (
              <div key={f.title} className="glass rounded-2xl p-6">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-2xl">{f.icon}</span>
                  <h3 className="text-lg font-bold text-slate-900">{f.title}</h3>
                </div>
                <ul className="space-y-2 text-sm text-slate-600">
                  {f.points.map((pt, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-brand-600 font-bold">✓</span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Advantages */}
        <section className="glass rounded-2xl p-6 sm:p-8 border-l-4 border-l-brand-600">
          <h2 className="text-2xl font-display font-bold text-slate-900 mb-4 flex items-center gap-2">
            <span>⭐</span> Advantages for Students
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {advantages.map((adv, idx) => (
              <div key={idx} className="flex items-start gap-2.5 text-sm text-slate-700 bg-white/70 p-3 rounded-xl border border-slate-200/80">
                <span className="text-emerald-600 font-bold">✔</span>
                <span>{adv}</span>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="text-center pt-2">
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link to="/subjects" className="px-6 py-3 rounded-xl btn-primary font-semibold hover:opacity-90 transition">
              Browse Subject Guides
            </Link>
            <Link to="/register" className="px-6 py-3 rounded-xl bg-white border border-slate-200 text-slate-800 font-semibold hover:bg-blue-50 transition">
              Create Free Account
            </Link>
            <Link to="/developer" className="px-6 py-3 rounded-xl bg-white border border-slate-200 text-brand-700 font-semibold hover:bg-blue-50 transition">
              Meet the Developer
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
