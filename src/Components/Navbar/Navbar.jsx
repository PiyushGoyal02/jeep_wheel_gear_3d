import { useState, useEffect } from 'react';
import { Search, Menu, X } from 'lucide-react';

const InstagramIcon = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none" />
  </svg>
);
import '../../CSS_CODE/Navbar/Navbar.css';

const NAV_LINKS = [
  { label: 'Home',         href: '#home' },
  { label: 'Products',     href: '#products' },
  { label: 'Camo Nets',    href: '#camo-nets' },
  { label: 'Persian Mats', href: '#persian-mats' },
  { label: 'Customize',    href: '#customize' },
  { label: 'Reviews',      href: '#reviews' },
];

export default function Navbar() {
  const [scrolled,     setScrolled]     = useState(false);
  const [activeLink,   setActiveLink]   = useState('Home');
  const [menuOpen,     setMenuOpen]     = useState(false);

  /* ── Scroll detection ── */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* ── Body scroll lock when mobile menu is open ── */
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  const handleNavClick = (link) => {
    setActiveLink(link.label);
    setMenuOpen(false);
    const target = document.querySelector(link.href);
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <nav className={`navbar${scrolled ? ' scrolled' : ''}`} role="navigation" aria-label="Main navigation">
        <div className="navbar__inner">

          {/* ── LEFT: Logo ── */}
          <a className="navbar__logo" href="#home" onClick={() => handleNavClick(NAV_LINKS[0])}>
            <span className="navbar__logo-pulse" aria-hidden="true" />
            <span className="navbar__logo-text">Wheel.Gear</span>
            <span className="navbar__logo-tagline">// EST. 2023</span>
          </a>

          {/* ── CENTER: Nav links ── */}
          <ul className="navbar__nav" role="list">
            {NAV_LINKS.map((link) => (
              <li key={link.label} className="navbar__nav-item">
                <button
                  className={`navbar__nav-link${activeLink === link.label ? ' active' : ''}`}
                  onClick={() => handleNavClick(link)}
                  aria-current={activeLink === link.label ? 'page' : undefined}
                >
                  {link.label}
                  <span className="navbar__nav-dot" aria-hidden="true" />
                </button>
              </li>
            ))}
          </ul>

          {/* ── RIGHT: Actions ── */}
          <div className="navbar__actions">
            <button className="navbar__icon-btn" aria-label="Open search">
              <Search size={18} strokeWidth={1.8} />
            </button>

            <a
              className="navbar__icon-btn"
              href="https://instagram.com/wheel.gear"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit wheel.gear on Instagram"
            >
              <InstagramIcon size={18} />
            </a>

            <span className="navbar__divider" aria-hidden="true" />

            <a className="navbar__cta" href="#products" onClick={() => handleNavClick(NAV_LINKS[1])}>
              Order Now
              <span className="navbar__cta-arrow" aria-hidden="true">→</span>
            </a>
          </div>

          {/* ── HAMBURGER (mobile) ── */}
          <button
            className="navbar__hamburger"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
          >
            <Menu size={20} strokeWidth={1.8} />
          </button>

        </div>
      </nav>

      {/* ── MOBILE OVERLAY ── */}
      <div
        id="mobile-menu"
        className={`navbar__overlay${menuOpen ? ' open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation menu"
      >
        {/* Header */}
        <div className="navbar__overlay-header">
          <div className="navbar__overlay-logo">
            <span className="navbar__logo-pulse" aria-hidden="true" />
            <span className="navbar__logo-text">Wheel.Gear</span>
          </div>
          <button
            className="navbar__overlay-close"
            onClick={() => setMenuOpen(false)}
            aria-label="Close menu"
          >
            <X size={20} strokeWidth={1.8} />
          </button>
        </div>

        {/* Links */}
        <ul className="navbar__overlay-nav" role="list">
          {NAV_LINKS.map((link) => (
            <li key={link.label}>
              <button
                className={`navbar__overlay-link${activeLink === link.label ? ' active' : ''}`}
                onClick={() => handleNavClick(link)}
                aria-current={activeLink === link.label ? 'page' : undefined}
              >
                {link.label}
              </button>
            </li>
          ))}
        </ul>

        {/* Footer actions */}
        <div className="navbar__overlay-footer">
          <a className="navbar__overlay-cta" href="#products" onClick={() => handleNavClick(NAV_LINKS[1])}>
            Order Now →
          </a>
          <a
            className="navbar__overlay-icon"
            href="https://instagram.com/wheel.gear"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
          >
            <InstagramIcon size={20} />
          </a>
        </div>
      </div>
    </>
  );
}
