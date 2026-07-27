import { Link } from 'react-router-dom';
import d8Logo from '../assets/d8 logo.jpeg';

export default function Footer() {
  return (
    <footer className="bg-surface border-t border-outline-variant/30 py-16 px-4 lg:px-12">
      <div className="max-w-[1280px] mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        {/* Brand */}
        <div className="md:col-span-1">
          <Link to="/" className="flex items-center gap-3 mb-4">
            <img src={d8Logo} alt="D8 Dates" className="h-10 w-10 rounded-full object-cover" />
            <span className="font-headline text-xl font-bold text-primary">D8 Dates</span>
          </Link>
          <p className="text-sm text-on-surface-variant leading-relaxed">
            Premium artisanal flavored dates, harvested with heritage and crafted for the modern palate.
          </p>
        </div>

        {/* Heritage Links */}
        <div>
          <h4 className="font-semibold text-xs uppercase tracking-widest text-primary mb-5">Heritage</h4>
          <ul className="space-y-3">
            {['Our Story', 'The Process', 'Sourcing'].map((item) => (
              <li key={item}>
                <Link to="/about" className="text-sm text-on-surface-variant hover:text-primary transition-colors">
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Connect */}
        <div>
          <h4 className="font-semibold text-xs uppercase tracking-widest text-primary mb-5">Connect</h4>
          <div className="flex items-center gap-4 mb-4">
            <button className="text-on-surface-variant hover:text-primary transition-colors">
              <span className="material-symbols-outlined text-[22px]">share</span>
            </button>
            <button className="text-on-surface-variant hover:text-primary transition-colors">
              <span className="material-symbols-outlined text-[22px]">mail</span>
            </button>
            <button className="text-on-surface-variant hover:text-primary transition-colors">
              <span className="material-symbols-outlined text-[22px]">location_on</span>
            </button>
          </div>
          <p className="text-sm text-on-surface-variant">Follow our journey on social.</p>
        </div>

        {/* Newsletter */}
        <div>
          <h4 className="font-semibold text-xs uppercase tracking-widest text-primary mb-5">Newsletter</h4>
          <p className="text-sm text-on-surface-variant mb-4">Stay updated on new arrivals and heritage stories.</p>
          <div className="flex flex-col gap-2">
            <input
              type="email"
              placeholder="Email address"
              className="bg-transparent border-b border-outline py-2 text-sm text-on-surface placeholder:text-outline focus:outline-none focus:border-primary transition-colors"
            />
            <button className="mt-2 bg-primary text-on-primary py-3 px-6 text-xs uppercase tracking-widest font-semibold hover:bg-primary-container transition-colors rounded">
              Subscribe
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="max-w-[1280px] mx-auto mt-12 pt-6 border-t border-outline-variant/30 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-xs text-on-surface-variant">
          © {new Date().getFullYear()} D8 Gourmet Date Oasis. All rights reserved.
        </p>
        <div className="flex items-center gap-6">
          <Link to="/contact" className="text-xs text-on-surface-variant hover:text-primary transition-colors">Privacy Policy</Link>
          <Link to="/contact" className="text-xs text-on-surface-variant hover:text-primary transition-colors">Terms of Service</Link>
        </div>
      </div>
    </footer>
  );
}
