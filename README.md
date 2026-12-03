# Rock 'n' Roll Pies 🥧🎸

Website for **Rock 'n' Roll Pies**, a Berlin pop-up pie kitchen serving handmade pies named after rock classics
(Möö-terhead, Fet-A-Llica, ChoriZZo Top…), with craft beer and loud tunes.

The site was first built and hosted on AWS. It has since been revived, refactored and redesigned with a bolder
gig-poster look, and now deploys on Vercel.

## Features

- **Gig-poster design system**: CSS custom properties for colour, fluid type and spacing; Anton, Permanent Marker
  and Archivo fonts (self-hosted); a film-grain overlay, tilted ticker strips, ticket-stub event cards and
  album-cover pie cards
- **Video hero** that serves a separate portrait clip to phones, and falls back to a still image for users who prefer
  reduced motion
- **Data-driven content**: pies, gigs, gallery photos and contact details live in `src/data/`. A gig dated in the future
  automatically becomes the "Next pop-up", with an embedded map.
- **Masonry photo gallery** with a lightbox (zoom, captions, thumbnails); new photos are picked up automatically
  with `import.meta.glob`
- **Contact form** posting to Formspree, with loading and error states
- **Performance**: route-level code splitting, lazy-loaded images, WebP images and H.264 video re-encoded for the web
  (media went from about 135 MB to about 25 MB)
- **Accessibility**: semantic landmarks, a skip link, a keyboard-friendly mobile menu (Escape to close, focus styles,
  `aria-expanded`), descriptive alt text, and respect for `prefers-reduced-motion`

## Tech stack

React 18 · Vite 5 · React Router 6 · plain CSS (custom properties) · yet-another-react-lightbox · Formspree · Vercel

## Getting started

```bash
npm install
npm run dev       # start the dev server at http://localhost:5173
npm run build     # production build to dist/
npm run preview   # serve the production build locally
npm run lint
```

## Project structure

```
src/
  assets/        images (WebP), gallery photos, compressed video
  components/    Navbar, Footer, Hero, PieCard, NextPopUp, Marquee, Reveal
  data/          site.js, pies.js, events.js, gallery.js  ← edit content here
  hooks/         usePageTitle
  pages/         Home, About, Events, Gallery, Socials, Contact, Trailer, Status (success / 404)
  styles/        global.css (design tokens, buttons, utilities)
```

### Announcing a new pop-up

Add an entry to `src/data/events.js`:

```js
{
  date: '2027-03-14',
  time: '18:00 – late',
  venue: 'Venue name',
  address: 'Street 1, 10245 Berlin',
  blurb: ['What to expect…'],
}
```

It shows up as **Next pop-up** on the home and Gigs pages until the date passes, then moves to **Past gigs**.

## Deployment

The site deploys on Vercel, which detects Vite automatically. `vercel.json` rewrites every route to `index.html`, so
deep links like `/gallery` work on refresh. It also gives the hashed assets long cache headers.
