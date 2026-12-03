import React from 'react';
import './Socials.css';
import '../../../App.css';
import { InstagramEmbed } from 'react-social-media-embed';

export default function Socials() {
  return (
    <>
    <div className="socials">
      <h1 className='socials-h1'>Follow us on Instagram, Rock with us on Spotify</h1>
      <div className="feeds">
      <div className='insta' style={{ display: 'flex', justifyContent: 'center' }}>
        <InstagramEmbed url="https://www.instagram.com/p/C7BeFkwt2Iy/" captioned /> 
       
      </div>
      <div className="spotify">
      <iframe
        title="Spotify Playlist"
        className="spotify-iframe"
        src="https://open.spotify.com/embed/playlist/0KBB79Rkb36LDne0LPJaYJ?utm_source=generator"
        // width="468"
        // height="700"
        frameBorder="0"
        allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
        allowFullScreen
        loading="lazy"
      ></iframe>
      </div>
      </div>
      </div>
    </>
  );
}