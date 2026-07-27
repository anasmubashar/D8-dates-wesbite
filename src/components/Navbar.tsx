import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import d8Logo from '../assets/d8 logo.jpeg';
import { useCart } from '../context/CartContext';

const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'Products', path: '/products' },
  { label: 'About', path: '/about' },
  { label: 'Contact', path: '/contact' },
];

export default function Navbar() {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const { totalItems, toggleCart } = useCart();

  return (
    <header className="fixed top-0 w-full z-50 bg-surface/90 backdrop-blur-md shadow-[0_1px_12px_rgba(66,25,10,0.05)]">
      <div className="h-20 max-w-[1280px] mx-auto px-4 lg:px-12 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3">
          <img
            src={d8Logo}
            alt="D8 Dates Logo"
            className="h-10 w-10 rounded-full object-cover shadow"
          />
          <span className="font-semibold text-2xl text-primary hidden sm:block tracking-tight" style={{ fontFamily: 'Libre Caslon Text, serif' }}>
            D8 Dates
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`text-sm transition-colors ${
                location.pathname === link.path
                  ? 'text-primary font-semibold'
                  : 'text-on-surface-variant hover:text-primary'
              }`}
              style={{ fontFamily: 'Work Sans, sans-serif' }}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-5">
          <button 
            className="text-on-surface-variant hover:text-primary transition-colors relative"
            onClick={toggleCart}
          >
            <span className="material-symbols-outlined">shopping_bag</span>
            {totalItems > 0 && (
              <span className="absolute -top-1 -right-1 bg-secondary text-on-secondary text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                {totalItems}
              </span>
            )}
          </button>
          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-on-surface-variant hover:text-primary transition-colors"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span className="material-symbols-outlined">{menuOpen ? 'close' : 'menu'}</span>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-surface border-t border-outline-variant/30 px-4 py-6 flex flex-col gap-4">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setMenuOpen(false)}
              className={`text-base py-2 border-b border-outline-variant/20 transition-colors ${
                location.pathname === link.path
                  ? 'text-primary font-semibold'
                  : 'text-on-surface-variant hover:text-primary'
              }`}
              style={{ fontFamily: 'Work Sans, sans-serif' }}
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
