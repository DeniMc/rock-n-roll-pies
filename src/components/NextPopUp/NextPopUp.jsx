import { Link } from 'react-router-dom';
import { FaInstagram } from 'react-icons/fa';
import { formatEventDate, mapEmbedUrl, upcomingEvents } from '../../data/events';
import { site } from '../../data/site';
import './NextPopUp.css';

/**
 * Ticket-stub style block for the next pop-up.
 * If no future date is in src/data/events.js yet, it shows a "coming soon" teaser.
 */
export default function NextPopUp({ showMap = false }) {
  const next = upcomingEvents[0];

  if (!next) {
    return (
      <div className="ticket ticket--soon">
        <div className="ticket__main">
          <p className="ticket__label">Next pop-up</p>
          <h3 className="ticket__title display">
            Coming <span>soon</span>
          </h3>
          <p className="ticket__text">
            The ovens are warming up and the amps are going back on. A new date is being cooked up right now. Follow us
            to hear first, or book us for your own bar, party or festival.
          </p>
          <div className="ticket__actions">
            <a href={site.instagram} target="_blank" rel="noreferrer" className="btn">
              <FaInstagram aria-hidden="true" /> Get the news
            </a>
            <Link to="/contact" className="btn btn--outline">
              Book a pop-up
            </Link>
          </div>
        </div>
        <div className="ticket__stub" aria-hidden="true">
          <span>Admit one</span>
          <strong>TBA</strong>
          <span>Berlin</span>
        </div>
      </div>
    );
  }

  const [weekday, ...rest] = formatEventDate(next.date).split(' ');

  return (
    <div className="ticket">
      <div className="ticket__main">
        <p className="ticket__label">Next pop-up</p>
        <h3 className="ticket__title display">{next.venue}</h3>
        <p className="ticket__meta">
          <strong>{weekday}</strong> {rest.join(' ')} · {next.time}
          <br />
          {next.address}
        </p>
        {next.blurb?.map((p) => (
          <p className="ticket__text" key={p}>
            {p}
          </p>
        ))}
        {showMap && (
          <div className="ticket__map">
            <iframe
              title={`Map showing ${next.venue}`}
              src={mapEmbedUrl(next.address)}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        )}
      </div>
      <div className="ticket__stub" aria-hidden="true">
        <span>Admit one</span>
        <strong>{new Date(`${next.date}T12:00:00`).getDate()}</strong>
        <span>{new Date(`${next.date}T12:00:00`).toLocaleDateString('en-GB', { month: 'short' })}</span>
      </div>
    </div>
  );
}
