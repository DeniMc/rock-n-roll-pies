import { useState } from 'react';
import Lightbox from 'yet-another-react-lightbox';
import Captions from 'yet-another-react-lightbox/plugins/captions';
import Thumbnails from 'yet-another-react-lightbox/plugins/thumbnails';
import Zoom from 'yet-another-react-lightbox/plugins/zoom';
import 'yet-another-react-lightbox/styles.css';
import 'yet-another-react-lightbox/plugins/captions.css';
import 'yet-another-react-lightbox/plugins/thumbnails.css';
import usePageTitle from '../../hooks/usePageTitle';
import { galleryImages } from '../../data/gallery';
import './Gallery.css';

const slides = galleryImages.map(({ src, title, description, alt }) => ({ src, title, description, alt }));

export default function Gallery() {
  usePageTitle('Gallery');
  const [index, setIndex] = useState(-1);

  return (
    <div className="page gallery">
      <header className="page-header">
        <div className="container">
          <p className="kicker">Rock &apos;n&apos; Roll Pie</p>
          <h1>
            Picture <span>show</span>
          </h1>
          <p className="lede">
            {galleryImages.length} snaps from pie nights past. Tap any photo to see it full size.
          </p>
        </div>
      </header>

      <section className="section">
        <div className="container">
          <ul className="gallery__grid">
            {galleryImages.map((img, i) => (
              <li key={img.thumb}>
                <button type="button" className="gallery__item" onClick={() => setIndex(i)}>
                  <img src={img.thumb} alt={img.alt} loading="lazy" decoding="async" />
                  {img.title && <span className="gallery__caption">{img.title}</span>}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Lightbox
        open={index >= 0}
        index={index}
        close={() => setIndex(-1)}
        slides={slides}
        plugins={[Captions, Thumbnails, Zoom]}
        captions={{ descriptionTextAlign: 'center' }}
        styles={{ container: { backgroundColor: 'rgba(14, 12, 12, 0.96)' } }}
      />
    </div>
  );
}
