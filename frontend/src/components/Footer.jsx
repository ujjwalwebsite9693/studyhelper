import { Link } from 'react-router-dom';
import { CONTACT } from '../constants/contact';

export default function Footer() {
  return (
    <footer className="border-t border-blue-200/80 bg-gradient-to-b from-[#FAF7F2] to-[#F3EFE6] text-sm text-slate-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-14 pb-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
          {/* Brand Column */}
          <div>
            <Link to="/" className="font-display font-extrabold text-2xl inline-block mb-3 text-slate-900">
              HUB<span className="text-gradient">STUDY</span>
            </Link>
            <p className="text-sm text-slate-600 leading-relaxed mb-4">
              All-in-one academic portal for CSE &amp; IT diploma students. Notes, solved PYQs, syllabus PDFs, and instant SBTE results — 100% free.
            </p>
            <div className="flex flex-wrap gap-2">
              <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-blue-100 text-brand-700">
                100% Free
              </span>
              <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-white border border-slate-200 text-slate-700">
                Sem 1 to 6
              </span>
            </div>
          </div>

          {/* Student Tools */}
          <div>
            <h4 className="font-bold text-slate-900 mb-3 text-xs uppercase tracking-wider">Student Tools</h4>
            <ul className="space-y-2 text-xs">
              <li><Link to="/" className="hover:text-brand-700 transition">🏠 Home</Link></li>
              <li><Link to="/subjects" className="hover:text-brand-700 transition">📄 Subject Syllabus</Link></li>
              <li><Link to="/documents" className="hover:text-brand-700 transition">📚 Notes &amp; Documents</Link></li>
              <li><Link to="/result" className="hover:text-brand-700 transition">🎓 SBTE Result Checker</Link></li>
              <li><Link to="/notices" className="hover:text-brand-700 transition">📢 Notices &amp; Updates</Link></li>
              <li><Link to="/team" className="hover:text-brand-700 transition">👥 Our Team</Link></li>
            </ul>
          </div>

          {/* Legal & Support */}
          <div>
            <h4 className="font-bold text-slate-900 mb-3 text-xs uppercase tracking-wider">Legal &amp; Support</h4>
            <ul className="space-y-2 text-xs">
              <li><Link to="/about" className="hover:text-brand-700 transition">ℹ️ About HUB STUDY</Link></li>
              <li><Link to="/help" className="hover:text-brand-700 transition">❓ Help &amp; FAQs</Link></li>
              <li><Link to="/contact" className="hover:text-brand-700 transition">✉️ Contact Us</Link></li>
              <li><Link to="/privacy-policy" className="hover:text-brand-700 transition">🔒 Privacy Policy</Link></li>
              <li><Link to="/terms" className="hover:text-brand-700 transition">📜 Terms of Service</Link></li>
            </ul>
          </div>

          {/* Connect & Portals */}
          <div>
            <h4 className="font-bold text-slate-900 mb-3 text-xs uppercase tracking-wider">Connect &amp; Portals</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link to="/developer" className="text-brand-700 font-semibold hover:underline flex items-center gap-2">
                  👨‍💻 About Developer
                </Link>
              </li>
              <li>
                <a href={CONTACT.websiteUrl} target="_blank" rel="noopener noreferrer" className="hover:text-brand-700 transition flex items-center gap-2">
                  🌐 {CONTACT.website} ↗
                </a>
              </li>
              <li>
                <a href={CONTACT.whatsappUrl} target="_blank" rel="noopener noreferrer" className="hover:text-brand-700 transition flex items-center gap-2">
                  💬 WhatsApp ({CONTACT.whatsappDisplay})
                </a>
              </li>
              <li>
                <a href={CONTACT.instagramUrl} target="_blank" rel="noopener noreferrer" className="hover:text-brand-700 transition flex items-center gap-2">
                  📸 Instagram (@{CONTACT.instagramHandle})
                </a>
              </li>
              <li>
                <Link to="/admin/login" className="hover:text-brand-700 transition flex items-center gap-2">
                  🔐 Admin Login Portal
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 border-t border-slate-200/80 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-600">
          <p>
            © {new Date().getFullYear()} <strong>HUB STUDY</strong>. Developed by{' '}
            <Link to="/developer" className="text-brand-700 hover:underline font-semibold">
              {CONTACT.developer}
            </Link>.
          </p>
          <p className="text-slate-500">
            Built for Diploma Engineering Students · SBTE Bihar
          </p>
        </div>
      </div>
    </footer>
  );
}
