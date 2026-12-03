import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FaPlay } from 'react-icons/fa';
import { site } from '../../data/site';
import heroVideo from '../../assets/video/hero.mp4';
import heroPoster from '../../assets/video/hero-poster.webp';
import mobileVideo from '../../assets/video/hero-mobile.mp4';
import mobilePoster from '../../assets/video/hero-mobile-poster.webp';
import './Hero.css';

const MOBILE_QUERY = '(max-width: 640px) and (orientation: portrait)';
const REDUCED_MOTION = '(prefers-reduced-motion: reduce)';

// Pick the right clip up front so phones never download the desktop video
function pickSource() {
  const mobile = window.matchMedia(MOBILE_QUERY).matches;
  return mobile ? { src: mobileVideo, poster: mobilePoster } : { src: heroVideo, poster: heroPoster };
}

export default function Hero() {
  const [media, setMedia] = useState(pickSource);
  const [reduceMotion] = useState(() => window.matchMedia(REDUCED_MOTION).matches);

  useEffect(() => {
    const mq = window.matchMedia(MOBILE_QUERY);
    const onChange = () => setMedia(pickSource());
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return (
    <section className="hero" aria-label="Intro">
      <div className="hero__media" aria-hidden="true">
        {reduceMotion ? (
          <img src={media.poster} alt="" />
        ) : (
          <video
            key={media.src}
            src={media.src}
            poster={media.poster}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
          />
        )}
      </div>

      <div className="hero__content container">
        <p className="hero__kicker marker">Berlin&apos;s loudest pie kitchen</p>
        <h1 className="hero__title display">
          <span className="hero__line">Rock &apos;n&apos; Roll</span>
          <span className="hero__line hero__line--pink">Pie Kitchen</span>
        </h1>
        <p className="hero__tagline">{site.tagline}.</p>
        <div className="hero__actions">
          <a href="#menu" className="btn">
            See the menu
          </a>
          <Link to="/video" className="btn btn--outline">
            <FaPlay aria-hidden="true" /> Watch the trailer
          </Link>
        </div>
      </div>

      <div className="hero__sticker" aria-hidden="true">
        <span>Hand&shy;made</span>
        <strong>Pies</strong>
        <span>baked loud</span>
      </div>

      <a href="#menu" className="hero__scroll" aria-label="Scroll to the menu">
        <span />
      </a>
    </section>
  );
}
