import { Link } from 'react-router-dom';
import usePageTitle from '../../hooks/usePageTitle';
import trailer from '../../assets/video/trailer.mp4';
import poster from '../../assets/video/hero-poster.webp';
import './Trailer.css';

export default function Trailer() {
  usePageTitle('Trailer');

  return (
    <div className="page trailer">
      <header className="page-header">
        <div className="container">
          <p className="kicker">Now showing</p>
          <h1>
            The <span>trailer</span>
          </h1>
        </div>
      </header>
      <section className="section">
        <div className="container">
          <div className="trailer__screen">
            <video src={trailer} poster={poster} controls playsInline preload="metadata">
              Your browser can&apos;t play this video.
            </video>
          </div>
          <div className="trailer__actions">
            <Link to="/events" className="btn">
              Catch us live
            </Link>
            <Link to="/gallery" className="btn btn--outline">
              See the photos
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
