import { Link } from 'react-router-dom';
import { CONTACT } from '../constants/contact';

export default function Footer() {
  return (
    <footer className="mt-auto pt-12 pb-6 border-t border-slate-200/70 bg-[#FAF7F2]">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
          <div>
            <div className="font-display font-bold text-xl mb-3">
              HUB<span className="text-gradient">STUDY</span>
            </div>
            <p className="text-slate-500 text-sm leading-relaxed mb-4">
              Comprehensive study material portal for CSE & IT diploma students. Your one-stop destination for notes, PYQs, syllabus, and results.
            </p>
          </div>
          
          <div>
            <h3 className="font-semibold text-slate-800 mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm text-slate-500">
              <li><Link to="/" className="hover:text-brand-700 transition">Home</Link></li>
              <li><Link to="/subjects" className="hover:text-brand-700 transition">Subject Guides</Link></li>
              <li><Link to="/documents" className="hover:text-brand-700 transition">Documents</Link></li>
              <li><Link to="/team" className="hover:text-brand-700 transition">Team</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold text-slate-800 mb-4">Legal</h3>
            <ul className="space-y-2 text-sm text-slate-500">
              <li><Link to="/about" className="hover:text-brand-700 transition">About Us</Link></li>
              <li><Link to="/privacy-policy" className="hover:text-brand-700 transition">Privacy Policy</Link></li>
              <li><Link to="/terms" className="hover:text-brand-700 transition">Terms of Service</Link></li>
              <li><Link to="/contact" className="hover:text-brand-700 transition">Contact Us</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold text-slate-800 mb-4">Connect</h3>
            <ul className="space-y-2 text-sm text-slate-500">
              <li>
                <Link to="/developer" className="hover:text-brand-700 transition flex items-center gap-2 text-sky-700 font-medium">
                  👨‍💻 About Developer
                </Link>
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
        
        <div className="pt-6 border-t border-slate-200/70 text-center text-xs text-slate-600">
          <p>Copyright © {new Date().getFullYear()} HUB STUDY. Developed by <Link to="/developer" className="text-sky-700 hover:underline font-medium">{CONTACT.developer}</Link>.</p>
        </div>
      </div>
    </footer>
  );
}
