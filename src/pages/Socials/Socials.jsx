import { InstagramEmbed } from 'react-social-media-embed';
import { FaInstagram, FaSpotify } from 'react-icons/fa';
import Reveal from '../../components/Reveal';
import usePageTitle from '../../hooks/usePageTitle';
import { site } from '../../data/site';
import './Socials.css';

export default function Socials() {
  usePageTitle('Follow us');

  return (
    <div className="page socials">
      <header className="page-header">
        <div className="container">
          <p className="kicker">Stay in the loop</p>
          <h1>
            Follow <span>along</span>
          </h1>
          <p className="lede">
            New pop-up dates land on Instagram first. And the soundtrack to every pie night is right here on Spotify.
          </p>
        </div>
      </header>

      <section className="section">
        <div className="container socials__grid">
          <Reveal className="socials__card">
            <div className="socials__head">
              <FaInstagram aria-hidden="true" />
              <h2 className="display">Instagram</h2>
            </div>
            <div className="socials__embed socials__embed--insta">
              <InstagramEmbed url={site.instagramFeaturedPost} width="100%" captioned />
            </div>
            <a className="btn btn--small" href={site.instagram} target="_blank" rel="noreferrer">
              Follow {site.instagramHandle}
            </a>
          </Reveal>

          <Reveal className="socials__card" delay={120}>
            <div className="socials__head">
              <FaSpotify aria-hidden="true" />
              <h2 className="display">The pie playlist</h2>
            </div>
            <div className="socials__embed socials__embed--spotify">
              <iframe
                title="Rock 'n' Roll Pies Spotify playlist"
                src={site.spotifyEmbed}
                allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                loading="lazy"
              />
            </div>
            <a className="btn btn--small" href={site.spotifyPlaylist} target="_blank" rel="noreferrer">
              Open in Spotify
            </a>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
