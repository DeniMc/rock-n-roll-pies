import { Link } from 'react-router-dom';
import usePageTitle from '../../hooks/usePageTitle';
import logo from '../../assets/brand/logo-colour.webp';
import './StatusPage.css';

/** Shared layout for the "message sent" and 404 pages. */
function StatusPage({ title, kicker, heading, accent, text, cta = 'Back to the pies', to = '/' }) {
  usePageTitle(title);
  return (
    <div className="page status">
      <div className="status__inner container">
        <img className="status__logo" src={logo} alt="" width="140" height="143" />
        <p className="kicker">{kicker}</p>
        <h1 className="display status__heading">
          {heading} <span>{accent}</span>
        </h1>
        <p className="lede">{text}</p>
        <Link to={to} className="btn">
          {cta}
        </Link>
      </div>
    </div>
  );
}

export function SuccessPage() {
  return (
    <StatusPage
      title="Message sent"
      kicker="Rock on!"
      heading="Message"
      accent="received"
      text="Thanks for reaching out. The Rock 'n' Roll Pie team will get back to you as soon as the ovens cool down."
    />
  );
}

export function NotFoundPage() {
  return (
    <StatusPage
      title="Page not found"
      kicker="Error 404"
      heading="This page has"
      accent="left the stage"
      text="Whatever you were looking for isn't here. Maybe someone ate it."
    />
  );
}
