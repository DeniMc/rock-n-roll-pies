import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { navLinks } from '../../data/site';
import logo from '../../assets/brand/logo-colour.webp';
import './Navbar.css';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  // Close the mobile menu whenever the route changes
  useEffect(() => setOpen(false), [pathname]);

  // Solid background once the page is scrolled
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock page scroll + allow Escape to close while the mobile menu is open
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <header className={`nav ${scrolled ? 'nav--solid' : ''} ${open ? 'nav--open' : ''}`}>
      <div className="nav__inner container">
        <Link to="/" className="nav__brand" aria-label="Rock 'n' Roll Pies, home">
          <img src={logo} alt="" width="48" height="49" />
          <span className="nav__wordmark">
            Rock &apos;n&apos; Roll <span>Pies</span>
          </span>
        </Link>

        <nav aria-label="Main">
          <ul id="nav-menu" className={`nav__menu ${open ? 'is-open' : ''}`}>
            {navLinks.map((link, i) => (
              <li key={link.to} style={{ '--i': i }}>
                <NavLink to={link.to} end={link.to === '/'} className="nav__link">
                  {link.label}
                </NavLink>
              </li>
            ))}
            <li className="nav__cta" style={{ '--i': navLinks.length }}>
              <Link to="/contact" className="btn btn--small">
                Book us
              </Link>
            </li>
          </ul>
        </nav>

        <button
          type="button"
          className={`nav__toggle ${open ? 'is-open' : ''}`}
          aria-expanded={open}
          aria-controls="nav-menu"
          onClick={() => setOpen((o) => !o)}
        >
          <span className="visually-hidden">{open ? 'Close menu' : 'Open menu'}</span>
          <span className="nav__burger" aria-hidden="true" />
        </button>
      </div>
    </header>
  );
}
