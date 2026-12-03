import { Link } from 'react-router-dom';
import Reveal from '../../components/Reveal';
import usePageTitle from '../../hooks/usePageTitle';
import piesBoss from '../../assets/about/pies-1.webp';
import pieClose from '../../assets/about/pies-2.webp';
import star1 from '../../assets/about/star-eats-1.webp';
import star2 from '../../assets/about/star-eats-2.webp';
import star3 from '../../assets/about/star-eats-3.webp';
import star4 from '../../assets/about/star-eats-4.webp';
import star5 from '../../assets/about/star-eats-5.webp';
import star6 from '../../assets/about/star-eats-6.webp';
import './About.css';

const legends = [star1, star2, star3, star4, star5, star6];

export default function About() {
  usePageTitle('Our story');

  return (
    <div className="page about">
      <header className="page-header">
        <div className="container">
          <p className="kicker">Rock &apos;n&apos; Roll Pie Kitchen</p>
          <h1>
            The true <span>story</span>
          </h1>
        </div>
      </header>

      <section className="section">
        <div className="container about__intro">
          <Reveal className="about__boss">
            <img src={piesBoss} alt="Al, the pie boss, throwing the horns behind a counter full of fresh pies" width="1400" height="933" />
            <span className="about__caption marker">The boss. Sir Al.</span>
          </Reveal>
          <Reveal className="about__copy" delay={120}>
            <p className="about__big">
              The illicit love spawn of local rock &apos;n&apos; roll icon Sir Alexander Wright. That&apos;s right.
              Wright?
            </p>
            <p>
              There is nothing better than shredding your air guitar, howling at the moon and getting lost in the
              music… except perhaps wrapping your juicy lips around one of rock &apos;n&apos; roll&apos;s finest
              creations: the humble pie. Not the Steve Marriott band, you numpties. A steaming hot, deliciously
              nutritious vessel for culinary experimentation.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section about__legends">
        <div className="container">
          <Reveal>
            <p className="kicker">The fan club</p>
            <h2 className="section-title">
              Even legends <em>eat pie</em>
            </h2>
          </Reveal>
          <ul className="about__wall">
            {legends.map((src, i) => (
              <Reveal as="li" key={src} delay={(i % 3) * 90} style={{ '--r': `${[-4, 3, -2, 4, -3, 2][i]}deg` }}>
                <img src={src} alt="A rock legend tucking into a Rock 'n' Roll pie (photo edit)" loading="lazy" />
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="container about__outro">
          <Reveal className="about__copy">
            <p>
              The pie is comfort food like no other. Homely, understated and underrated, but somehow open to a world of
              exotic possibilities. We love to eat. We love to bake. We love to experiment. Nothing beats the cosmic joy of
              discovering flavours to combine and entwine inside a golden work of crispy, edible art.
            </p>
            <p>
              Our rock &apos;n&apos; roll pies are a passion, a flight of fancy and a labour of love. Wash them down with
              a carefully selected beer, a glass of red, a dry cider… and a banging tune.
            </p>
            <blockquote className="about__quote display">
              In short, <span>these pies rock.</span>
            </blockquote>
            <Link to="/#menu" className="btn">
              Meet the pies
            </Link>
          </Reveal>
          <Reveal className="about__pie" delay={120}>
            <img src={pieClose} alt="A golden Rock 'n' Roll pie on a black plate" loading="lazy" width="933" height="1400" />
          </Reveal>
        </div>
      </section>
    </div>
  );
}
