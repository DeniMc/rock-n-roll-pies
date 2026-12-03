import { Link } from 'react-router-dom';
import Hero from '../../components/Hero/Hero';
import Marquee from '../../components/Marquee';
import PieCard from '../../components/PieCard/PieCard';
import NextPopUp from '../../components/NextPopUp/NextPopUp';
import Reveal from '../../components/Reveal';
import usePageTitle from '../../hooks/usePageTitle';
import { pies } from '../../data/pies';
import { galleryImages } from '../../data/gallery';
import storyImg from '../../assets/about/pies-1.webp';
import './Home.css';

const galleryTeaser = [0, 4, 8, 17, 21].map((i) => galleryImages[i]).filter(Boolean);

export default function Home() {
  usePageTitle();

  return (
    <div className="page home">
      <Hero />
      <Marquee />

      {/* ---------- Menu ---------- */}
      <section id="menu" className="section home-menu">
        <div className="container">
          <Reveal className="home-menu__head">
            <p className="kicker">Top of the pies</p>
            <h2 className="section-title">
              The pie chart <em>toppers</em>
            </h2>
            <p className="lede">
              Six greatest hits, each with its own album cover. Proper pastry, big fillings and a soundtrack to match.
            </p>
          </Reveal>

          <ul className="home-menu__grid">
            {pies.map((pie, i) => (
              <Reveal as="li" key={pie.name} delay={(i % 3) * 100}>
                <PieCard pie={pie} index={i} />
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- Next pop-up ---------- */}
      <section className="section home-gig">
        <div className="container">
          <Reveal>
            <NextPopUp />
          </Reveal>
          <Reveal className="home-gig__more">
            <Link to="/events">See all gigs →</Link>
          </Reveal>
        </div>
      </section>

      <Marquee items={['Pork Cider the Moon', 'Fet-A-Llica', 'Möö-terhead', 'ChoriZZo Top']} tilt={2} variant="cyan" />

      {/* ---------- Story ---------- */}
      <section className="section home-story">
        <div className="container home-story__grid">
          <Reveal className="home-story__img">
            <img src={storyImg} alt="Al, the pie boss, behind a counter full of fresh pies" loading="lazy" width="1400" height="933" />
          </Reveal>
          <Reveal className="home-story__text" delay={120}>
            <p className="kicker">The true story</p>
            <h2 className="section-title">
              Humble pie, <em>turned up</em> to eleven
            </h2>
            <p className="lede">
              Homely, understated and underrated, but open to a whole world of exotic possibilities. We love to eat, we
              love to bake, and we love to experiment. Then we wash it all down with a cold beer and a banging tune.
            </p>
            <Link to="/about" className="btn">
              Read our story
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ---------- Gallery teaser ---------- */}
      <section className="section home-gallery">
        <div className="container">
          <Reveal className="home-gallery__head">
            <h2 className="section-title">
              Pie night <em>picture show</em>
            </h2>
            <Link to="/gallery" className="btn btn--outline">
              Open the gallery
            </Link>
          </Reveal>
          <div className="home-gallery__strip">
            {galleryTeaser.map((img, i) => (
              <Reveal key={img.thumb} delay={i * 80} className="home-gallery__item">
                <Link to="/gallery" aria-label={`Open gallery: ${img.alt}`}>
                  <img src={img.thumb} alt={img.alt} loading="lazy" />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
