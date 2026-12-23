/**
 * Stops of the homepage timeline (components/HeroTimeline.astro), oldest first.
 * Pick articles whose picture is a real wide photo or painting (it is shown large); the year,
 * title, video and credit come from the article. `pos` is the CSS object-position of the picture
 * (its sides are cropped on most screens); `zoom` hides the white border of a scanned print.
 */
export const HERO_STOPS: { slug: string; hi: string; en: string; pos: string; zoom?: number }[] = [
  { slug: 'sindhu-ghati-sabhyata', hi: 'सिंधु घाटी', en: 'Indus Valley', pos: '60% 50%' },
  { slug: 'sanchi-stup', hi: 'साँची स्तूप', en: 'Sanchi Stupa', pos: '52% 15%' },
  { slug: 'brihadeshwar-mandir', hi: 'चोल वैभव', en: 'The Cholas', pos: '70% 15%' },
  { slug: 'konark-surya-mandir', hi: 'कोणार्क', en: 'Konark', pos: '46% 15%' },
  { slug: 'taj-mahal-nirman', hi: 'ताजमहल', en: 'Taj Mahal', pos: '50% 15%' },
  { slug: 'shivaji-ka-rajyabhishek', hi: 'शिवाजी का राज्याभिषेक', en: 'Shivaji crowned', pos: '78% 40%' },
  { slug: '1857-ka-sangram', hi: '1857 का संग्राम', en: 'Revolt of 1857', pos: '45% 40%' },
  { slug: 'swatantrata-1947', hi: 'स्वतंत्रता', en: 'Independence', pos: '14% 40%', zoom: 1.05 },
];
export const FIRST_STOP = 'brihadeshwar-mandir';
