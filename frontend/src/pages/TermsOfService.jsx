import PublicHeader from '../components/PublicHeader';

export default function TermsOfService() {
  const sections = [
    {
      num: '01',
      title: 'Acceptance of Terms',
      points: [
        'By accessing HUB STUDY (hubstudy.online), you agree to follow these Terms of Service.',
        'This platform is built strictly for educational & academic assistance.',
      ],
    },
    {
      num: '02',
      title: 'Educational Use Only',
      points: [
        'All notes, PYQs, syllabus PDFs, and quizzes are provided free for personal study.',
        'Commercial redistribution or selling of platform materials is strictly prohibited.',
      ],
    },
    {
      num: '03',
      title: 'Student Accounts',
      points: [
        'Provide accurate branch, semester, and board registration details.',
        'You are responsible for keeping your login password secure.',
      ],
    },
    {
      num: '04',
      title: 'Non-Government Disclaimer',
      points: [
        'HUB STUDY is an independent student-run portal, not an official SBTE or government website.',
        'Always verify official exam dates and notices from your college or SBTE portal.',
      ],
    },
    {
      num: '05',
      title: 'Content & Availability',
      points: [
        'We strive to keep all notes, syllabus PDFs, and result tools accurate and up to date.',
        'Features may be updated or improved anytime to serve students better.',
      ],
    },
    {
      num: '06',
      title: 'Contact & Support',
      points: [
        'For any questions regarding these terms, reach out at ujjwalmehta.in@gmail.com.',
      ],
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7F2]">
      <PublicHeader />

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 py-12">
        <div className="text-center mb-10">
          <span className="inline-block text-xs font-semibold px-3 py-1 rounded-full bg-blue-100 text-brand-700 mb-3">
            Platform Guidelines
          </span>
          <h1 className="text-3xl sm:text-4xl font-display font-extrabold text-slate-900">
            Terms of <span className="text-gradient">Service</span>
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
