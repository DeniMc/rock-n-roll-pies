import { useState } from 'react'
import Lightbox from 'yet-another-react-lightbox';
import "yet-another-react-lightbox/styles.css";
import { slides } from './data'
import {
  Captions,
  Download,
  Fullscreen,
  Thumbnails,
  Zoom,
} from 'yet-another-react-lightbox/plugins';
import 'yet-another-react-lightbox/plugins/captions.css';
import 'yet-another-react-lightbox/plugins/thumbnails.css';
import { Button } from '../../Button';
import './Gallery.css'

function Gallery() {
    const [open, setOpen] = useState(false);

    return (
      <>
      <div className="lightbox-container">
        <h2>Rock and Roll Pie Picture Show</h2>
        <p>Click on the button below to view</p>
       <Button className="btns"
          buttonStyle='btn--outline'
          buttonSize="btn--large" type='button' onClick={() => setOpen(true)}>RnR Pies Gallery</Button>
  
       <Lightbox
          plugins={[Captions, Download, Fullscreen, Zoom, Thumbnails]}
          captions={{showToggle: true,
            descriptionTextAlign: 'end',
          }}
          open={open}
          close={() => setOpen(false)}
          slides={slides}
        />
        </div>
      </>
    )
  }

export default Gallery