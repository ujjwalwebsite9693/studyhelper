import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { CONTACT } from '../constants/contact';

export default function Footer() {
  const [visitors, setVisitors] = useState(null);

  useEffect(() => {
    const BASE_VISITS = 1240;
    fetch('https://api.counterapi.dev/v1/hubstudy-online/visits/up')
      .then((r) => r.json())
      .then((data) => {
        if (typeof data?.count === 'number') {
          setVisitors(BASE_VISITS + data.count);
        } else {
          setVisitors(BASE_VISITS);
        }
      })
      .catch(() => setVisitors(BASE_VISITS));
  }, []);
  return (
    <footer className="bg-gradient-to-br from-blue-950 via-slate-950 to-black text-blue-50 border-t-4 border-brand-500 font-semibold">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 pt-14 pb-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
          {/* Brand Column */}
          <div>
            <Link to="/" className="font-display font-extrabold text-2xl inline-block mb-3 text-white">
              HUB<span className="text-sky-400">STUDY</span>
            </Link>
            <p className="text-sm text-blue-200/90 leading-relaxed mb-4">
              All-in-one academic portal for CSE &amp; IT diploma students. Notes, solved PYQs, syllabus PDFs, and instant SBTE results — 100% free.
            </p>
            <div className="flex flex-wrap gap-2">
              <span className="text-xs font-semibold px-3 py-1 rounded-full bg-white/10 border border-white/15 text-sky-300">
                100% Free
              </span>
              <span className="text-xs font-semibold px-3 py-1 rounded-full bg-white/10 border border-white/15 text-blue-100">
                Sem 1 to 6
              </span>
            </div>
          </div>

          {/* Student Tools */}
          <div>
            <h4 className="font-bold text-white mb-4 text-xs uppercase tracking-wider">Student Tools</h4>
            <ul className="space-y-2.5 text-sm text-blue-200/90">
              <li><Link to="/" className="hover:text-white transition">🏠 Home</Link></li>
              <li><Link to="/subjects" className="hover:text-white transition">📄 Subject Syllabus</Link></li>
              <li><Link to="/documents" className="hover:text-white transition">📚 Notes &amp; Documents</Link></li>
              <li><Link to="/result" className="hover:text-white transition">🎓 SBTE Result Checker</Link></li>
              <li><Link to="/notices" className="hover:text-white transition">📢 Notices &amp; Updates</Link></li>
              <li><Link to="/team" className="hover:text-white transition">👥 Our Team</Link></li>
            </ul>
          </div>

          {/* Legal & Support */}
          <div>
            <h4 className="font-bold text-white mb-4 text-xs uppercase tracking-wider">Legal &amp; Support</h4>
            <ul className="space-y-2.5 text-sm text-blue-200/90">
              <li><Link to="/about" className="hover:text-white transition">ℹ️ About HUB STUDY</Link></li>
              <li><Link to="/help" className="hover:text-white transition">❓ Help &amp; FAQs</Link></li>
              <li><Link to="/contact" className="hover:text-white transition">✉️ Contact Us</Link></li>
              <li><Link to="/privacy-policy" className="hover:text-white transition">🔒 Privacy Policy</Link></li>
              <li><Link to="/terms" className="hover:text-white transition">📜 Terms of Service</Link></li>
            </ul>
          </div>

          {/* Connect & Portals */}
          <div>
            <h4 className="font-bold text-white mb-4 text-xs uppercase tracking-wider">Connect &amp; Portals</h4>
            <ul className="space-y-2.5 text-sm text-blue-200/90">
              <li>
                <Link to="/developer" className="text-sky-300 font-semibold hover:underline flex items-center gap-2">
                  👨‍💻 About Developer
                </Link>
              </li>
              <li>
                <a href={CONTACT.websiteUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white transition flex items-center gap-2">
                  🌐 {CONTACT.website} ↗
                </a>
              </li>
              <li>
                <a href={CONTACT.whatsappUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white transition flex items-center gap-2">
                  💬 WhatsApp ({CONTACT.whatsappDisplay})
                </a>
              </li>
              <li>
                <a href={CONTACT.instagramUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white transition flex items-center gap-2">
                  📸 Instagram (@{CONTACT.instagramHandle})
                </a>
              </li>
              <li>
                <Link to="/admin/login" className="hover:text-white transition flex items-center gap-2">
                  🔐 Admin Login Portal
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar (centered & padded clear of floating buttons) */}
        <div className="pt-6 border-t border-white/15 text-center px-12 text-xs text-blue-200/80 space-y-1">
          <p>
            © {new Date().getFullYear()} <strong className="text-white">HUB STUDY</strong>. Developed by{' '}
            <Link to="/developer" className="text-sky-300 hover:underline font-semibold">
              {CONTACT.developer}
            </Link>.
          </p>
          <p className="text-blue-300/70">
            Built for Diploma Engineering Students · SBTE Bihar
          </p>
          {visitors !== null && (
            <div className="pt-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-sky-300 text-xs font-bold">
                👁️ Total Visitors: {visitors.toLocaleString()}
              </span>
            </div>
          )}
        </div>
      </div>
    </footer>
  );
}
