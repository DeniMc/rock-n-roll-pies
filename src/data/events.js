import mamaPoster from '../assets/events/mama-cafe-poster.webp';

/*
  Gigs & pop-ups.
  To announce a new pop-up, add an entry to this list. Anything dated today or later
  shows as "Next pop-up" (with a map); older entries move to "Past gigs" automatically.

  {
    date: '2027-03-14',          // YYYY-MM-DD
    time: '18:00 – late',
    venue: 'Venue name',
    address: 'Street 1, 10245 Berlin',
    poster: importedImage,       // optional
    blurb: ['Paragraph one', 'Paragraph two'],
  }
*/
export const events = [
  {
    date: '2024-05-24',
    time: '18:00 – late',
    venue: 'Mamá Cafe Winebar',
    address: 'Lenbachstr. 7, 10245 Berlin',
    poster: mamaPoster,
    blurb: [
      'We took over the wonderful Mamá Cafe Bar near Ostkreuz. As Ozzy sings: Mama, we’re coming home. And we came home big.',
      'An incredible, indelible, delectable menu, with the finest ingredients from our partner The Sausage Man Never Sleeps and hard-rocking craft beers from Vagabund Brauerei.',
    ],
  },
];

const today = new Date();
today.setHours(0, 0, 0, 0);

const byDate = (a, b) => new Date(a.date) - new Date(b.date);

export const upcomingEvents = events.filter((e) => new Date(e.date) >= today).sort(byDate);
export const pastEvents = events
  .filter((e) => new Date(e.date) < today)
  .sort(byDate)
  .reverse();

export function formatEventDate(iso) {
  return new Date(`${iso}T12:00:00`).toLocaleDateString('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

export function mapEmbedUrl(address) {
  return `https://www.google.com/maps?q=${encodeURIComponent(address)}&output=embed`;
}
