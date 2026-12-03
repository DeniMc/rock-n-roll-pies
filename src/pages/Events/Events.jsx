import NextPopUp from '../../components/NextPopUp/NextPopUp';
import Reveal from '../../components/Reveal';
import usePageTitle from '../../hooks/usePageTitle';
import { formatEventDate, pastEvents } from '../../data/events';
import './Events.css';

export default function Events() {
  usePageTitle('Gigs & pop-ups');

  return (
    <div className="page events">
      <header className="page-header">
        <div className="container">
          <p className="kicker">On tour (around Berlin)</p>
          <h1>
            Gigs &amp; <span>pop-ups</span>
          </h1>
          <p className="lede">
            We take over bars, cafés and backyards with a full menu of pies, craft beer from our friends and a playlist
            that&apos;s turned up loud.
          </p>
        </div>
      </header>

      <section className="section">
        <div className="container">
          <Reveal>
            <NextPopUp showMap />
          </Reveal>
        </div>
      </section>

      {pastEvents.length > 0 && (
        <section className="section events__past">
          <div className="container">
            <Reveal>
              <h2 className="section-title">
                Past <em>gigs</em>
              </h2>
            </Reveal>
            <ul className="events__list">
              {pastEvents.map((event) => (
                <Reveal as="li" key={`${event.date}-${event.venue}`} className="gig">
                  {event.poster && (
                    <img
                      className="gig__poster"
                      src={event.poster}
                      alt={`Gig poster for ${event.venue}`}
                      loading="lazy"
                      width="800"
                      height="1000"
                    />
                  )}
                  <div className="gig__info">
                    <p className="gig__date">{formatEventDate(event.date)}</p>
                    <h3 className="gig__venue display">{event.venue}</h3>
                    <p className="gig__address">
                      {event.address} · {event.time}
                    </p>
                    {event.blurb?.map((p) => (
                      <p key={p} className="gig__text">
                        {p}
                      </p>
                    ))}
                    <span className="gig__stamp" aria-hidden="true">
                      Sold out
                    </span>
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>
      )}
    </div>
  );
}
