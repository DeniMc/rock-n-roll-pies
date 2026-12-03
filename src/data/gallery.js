// Gallery images are picked up automatically from src/assets/gallery.
// Drop a new pie-night-N.webp into both full/ and thumb/ and it appears here.
const full = import.meta.glob('../assets/gallery/full/*.webp', { eager: true, import: 'default' });
const thumbs = import.meta.glob('../assets/gallery/thumb/*.webp', { eager: true, import: 'default' });

const captions = {
  1: ['Billy Pies', 'Pies with a sweet smile'],
  2: ['In the Pie Hole', 'Another SatisPied customer'],
  3: ['All eyes on pies', 'Our man Krysto, a Fet-A-Llica fan by night'],
  4: ['Pie kitchen fun', 'Pie men unite'],
  5: ['Al Pie Manager', 'Thumbs up for pie'],
  6: ['A pie picture is worth a thousand words', 'Simply the pie'],
  7: ['It’s getting hot in here', 'So take out all your pies'],
  8: ['Meet your heroes', 'Rock some pie'],
  9: ['For those about to pie', 'We salute you'],
  10: ['We are a happy family', 'Me, Billy and pie'],
  11: ['Now we’re cooking', 'We rock so you can savour'],
  12: ['Team Pie', 'All hands to the pie deck'],
  13: ['Cool your jets', 'Pies be thirsty work'],
  14: ['Pies for the whole family', 'When the kids call the shots, it’s pie every night'],
  15: ['Baby baby pie lovers', 'School’s out for pie night'],
  16: ['Please sir', 'Can I have some Pork Cider the Moon?'],
  17: ['Two pies better than one', 'The customer is king'],
  18: ['Should I stay or should I pollo?', 'Darlin’ you’ve got to let me know'],
  19: ['The man comes around', 'Around for pie'],
  20: ['No, you’re the pie man', 'Hairy pie love'],
  21: ['The humble pie', 'Bringing joy since before colour TV'],
  22: ['Jump up, jump up and eat pie', 'We have a winner'],
  23: ['Pie Night', 'Is my night'],
  24: ['Big Boss Man', 'Pie your eyes out'],
  25: ['Mama. Just killed a man', 'Put a pie against his head'],
  27: ['I stayed up all night', 'To get lucky pie'],
  34: ['Family Guy', 'Family for Pie'],
  35: ['Come into my kitchen', 'And will show you my pie'],
  36: ["we've been expecting you", 'Live and let pie'],
  37: ['Pie me to the moon', 'I want to pie'],
  38: ['Hot in the kitchen', 'The stakes are pie'],
  40: ['15 pies please', 'and one for my friend'],
  41: ['Oh danny boy', 'The pies the pies are calling me'],
  42: ['Pies to rock', 'and roll for'],
  43: ['I live to serve', 'hot tasty pie'],
  44: ['All killer', 'And tasty filler'],
  45: ['Fork you pie', "I won't do what you tell me"],
};

const numberOf = (path) => Number(path.match(/pie-night-(\d+)\.webp$/)[1]);

export const galleryImages = Object.keys(full)
  .sort((a, b) => numberOf(a) - numberOf(b))
  .map((path) => {
    const n = numberOf(path);
    const [title, description] = captions[n] ?? [];
    return {
      src: full[path],
      thumb: thumbs[path.replace('/full/', '/thumb/')],
      title,
      description,
      alt: title ? `${title} — Rock 'n' Roll Pies pie night` : `Rock 'n' Roll Pies pie night photo ${n}`,
    };
  });
