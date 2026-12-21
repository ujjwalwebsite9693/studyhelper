import PublicHeader from '../components/PublicHeader';

export default function PrivacyPolicy() {
  const sections = [
    {
      num: '01',
      title: 'Introduction',
      points: [
        'Welcome to HUB STUDY (hubstudy.online). We respect your privacy and protect your personal data.',
        'This policy explains how we handle your information when you use our educational portal.',
      ],
    },
    {
      num: '02',
      title: 'Information We Collect',
      points: [
        'Full Name & Board Email Address for account access.',
        'Board Registration Number (used for SBTE result fetching).',
        'Academic Branch (CSE/IT) & Current Semester to filter notes.',
      ],
    },
    {
      num: '03',
      title: 'How We Use Your Data',
      points: [
        'Deliver semester-specific notes, PYQs, syllabus, and routines.',
        'Authenticate your student dashboard securely.',
        'We never sell or rent your personal data to third parties.',
      ],
    },
    {
      num: '04',
      title: 'Cookies & Analytics',
      points: [
        'Essential session storage is used to keep you logged in.',
        'Google AdSense / analytics may use standard cookies for relevant educational ads.',
        'You can manage or clear cookies anytime from your browser settings.',
      ],
    },
    {
      num: '05',
      title: 'Data Security',
      points: [
        'Passwords are encrypted and never stored in plain text.',
        'Protected JWT authentication keeps student & admin sessions separate.',
      ],
    },
    {
      num: '06',
      title: 'Contact for Privacy',
      points: [
        'Have questions or want your account data removed?',
        'Email us directly at ujjwalmehta.in@gmail.com.',
      ],
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7F2]">
      <PublicHeader />

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 py-12">
        <div className="text-center mb-10">
          <span className="inline-block text-xs font-semibold px-3 py-1 rounded-full bg-blue-100 text-brand-700 mb-3">
            Legal &amp; Transparency
          </span>
          <h1 className="text-3xl sm:text-4xl font-display font-extrabold text-slate-900">
            Privacy <span className="text-gradient">Policy</span>
          </h1>
          <p className="text-sm text-slate-500 mt-2">Last Updated: December 2026</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {sections.map((sec) => (
            <div key={sec.num} className="glass rounded-2xl p-6 border-t-4 border-t-brand-600">
              <div className="flex items-center gap-3 mb-3">
                <span className="w-8 h-8 rounded-lg bg-blue-100 text-brand-700 font-bold text-xs flex items-center justify-center">
                  {sec.num}
                </span>
                <h2 className="text-lg font-bold text-slate-900">{sec.title}</h2>
              </div>
              <ul className="space-y-2 text-sm text-slate-600">
                {sec.points.map((pt, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-brand-600 font-bold mt-0.5">•</span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
