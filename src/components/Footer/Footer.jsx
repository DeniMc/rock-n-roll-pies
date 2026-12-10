import { Link, useLocation } from 'react-router-dom';
import { FaInstagram, FaSpotify } from 'react-icons/fa';
import { FiArrowUpRight } from 'react-icons/fi';
import { navLinks, partners, site } from '../../data/site';
import logo from '../../assets/brand/logo-colour.webp';
import './Footer.css';

export default function Footer() {
  const { pathname } = useLocation();
  // The big "book us" call-to-action is redundant on the contact pages themselves
  const showCta = !['/contact', '/success'].includes(pathname);

  return (
    <footer className="footer">
      {showCta && (
      <div className="footer__cta container">
        <p className="kicker">Got a party, a bar, a festival?</p>
        <h2 className="footer__headline display">
          Let&apos;s get <span>baking</span>
        </h2>
        <Link to="/contact" className="btn">
          Book a pop-up
        </Link>
      </div>
      )}

      <div className="footer__grid container">
        <div className="footer__brand">
          <img src={logo} alt="Rock 'n' Roll Pies logo" width="96" height="98" loading="lazy" />
          <p>
            Handmade pies, cold beer and loud music.
            <br />
            Pop-ups across {site.city}.
          </p>
        </div>

        <div>
          <h3 className="footer__title">Explore</h3>
          <ul className="footer__list">
            {navLinks.map((l) => (
              <li key={l.to}>
                <Link to={l.to}>{l.label}</Link>
              </li>
            ))}
            <li>
              <Link to="/video">Trailer</Link>
            </li>
            <li>
              <Link to="/contact">Contact</Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="footer__title">Partners</h3>
          <ul className="footer__list">
            {partners.map((p) => (
              <li key={p.name}>
                <a href={p.url} target="_blank" rel="noreferrer">
                  {p.name} <FiArrowUpRight aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="footer__title">Say hello</h3>
          <ul className="footer__list">
            <li>
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </li>
            <li>
              <a href={site.phoneHref}>{site.phone}</a>
            </li>
          </ul>
          <div className="footer__social">
            <a href={site.instagram} target="_blank" rel="noreferrer" aria-label="Instagram">
              <FaInstagram />
            </a>
            <a href={site.spotifyPlaylist} target="_blank" rel="noreferrer" aria-label="Spotify playlist">
              <FaSpotify />
            </a>
          </div>
        </div>
      </div>

      <div className="footer__bottom container">
        <small>
          © {new Date().getFullYear()} {site.name}. All rights reserved.
        </small>
        <small>
          Baked loud in {site.city} · Website built by{' '}
          <a className="footer__credit" href="https://www.denimcdesigns.com" target="_blank" rel="noreferrer">
            www.denimcdesigns.com
          </a>
        </small>
      </div>
    </footer>
  );
}
