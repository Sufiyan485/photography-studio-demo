// Edit the studio, services, images and copy here, then run npm run build.
export const studio = {
  name: 'Your Studio', photographer: 'Your Name', city: 'Your City',
  heroSeconds: 8, slideshowSeconds: 5,
  siteUrl: '', // Optional public base URL. Cloudflare Pages supplies one at build time.
  previewContacts: true, // Set to false after replacing the sample email and Instagram handle.
  phone: '+91 98XXX XXXXX', email: 'hello@yourstudio.in', instagram: '@yourstudio',
  booking: 'Booking 2026–27', preview:'48 hrs', reach:'India-wide', shoots: '600+', followers: '1,200+', advance: 25, reply: '24 hours',
  areas: ['City centre', 'Old town', 'Surrounding suburbs', 'Destinations across India'],
  story: [
    'My favourite wedding photograph is a little out of focus. It’s my parents laughing in the kitchen after all the guests had gone home. I grew up turning the pages of that album, always stopping at the same picture.',
    'That’s how I work today. I’ll help you find good light and give you a little direction, then step back for the parts you can’t plan. A glance across the dance floor. The grin just before the candles go out.'
  ],
  style: [
    ['Real expressions', 'I give you something to do together so you can forget about the camera. For portraits, we work through poses at your pace.'],
    ['Colour that feels familiar', 'I keep skin tones natural and let the light set the mood, from a sunlit nursery to a violet dance floor.'],
    ['A thoughtful edit', 'I look for wide scenes, small details and faces in the crowd. Your gallery follows the rhythm of the day.']
  ],
  testimonials: [
    ['Anika & Dev', 'Wedding', 'We kept coming back to one photo of our mums laughing together during the ceremony. Neither of us even saw that happen.'],
    ['Riya', 'Portfolio', 'I walked in worried about what to do with my hands. Ten minutes in, we were trying looks I’d never have picked on my own.'],
    ['Kabir & Mira', 'Baby', 'Our daughter needed two feeds and a long cuddle. Nobody rushed us, and my favourite photo is from one of those breaks.'],
    ['Nisha', 'Nightclub', 'The shot from behind the decks caught the whole crowd singing along. We had it in time for the morning recap.'],
    ['Meera', 'Birthday', 'Just before the cake came out, my daughter peeked through her fingers. That little grin is the picture we framed.'],
    ['Arjun', 'Event', 'We needed a photo of every speaker for the press team. My favourite was the one of them all laughing backstage.']
  ],
  steps: [
    ['Share your plans', 'Send your date, venue and a few words about the photos you want.'],
    ['Make a plan', 'We agree on coverage, timings and a quote before you reserve the date.'],
    ['Enjoy the shoot', 'We guide you when you need it and step back when the moment takes over.'],
    ['Open your gallery', 'Download your edited photographs, share favourites and choose prints.']
  ],
  maxExtraHours: 6,
  addons: [
    {id:'hours', label:'Extra hour of coverage', price:4000},
    {id:'photographer', label:'Additional photographer', price:12000},
    {id:'album', label:'Printed album · 20 pages', price:8500}
  ],
  whatsApp: 'I’d like to check availability and pricing',
}
const {city, name, advance} = studio
export const faq = [
  ['How far ahead should I book?', 'For weddings, aim for three to six months ahead. For studio sessions and parties, two to four weeks usually works. Ask about shorter notice too.'],
  ['How do I reserve a date?', `We confirm availability and send a written quote. A ${advance}% advance reserves your date, with the balance due on the shoot day.`],
  [`Do you travel outside ${city}?`, `Yes. We travel for weddings and events across India. Any extra travel or accommodation costs are agreed in writing before you book.`],
  ['When will I get my photographs?', 'Expect a small preview within '+studio.preview+'. Most full galleries take two weeks. For weddings, allow up to four weeks.'],
  ['Can I customise a package?', 'Yes. Tell us your timings, locations and must-have shots. We can combine sessions, extend coverage or add another photographer.'],
  ['What if my baby needs a break?', 'We leave time for feeding, changing and cuddles. We can also come to your home for the session.']
]

// Each hero uses the service accent on its last word.
export const services = [
  {id:'wedding', label:'Wedding', price:85000, cover:'wedding-garden-embrace',
    title:['We capture your','beautiful memories','forever'], accent:'#d94f30',
    summary:'From the first look to the last dance, with time for portraits of the two of you.',
    includes:['Up to 10 hours of coverage','Two photographers','400+ edited photographs']},
  {id:'nightclub', label:'Nightclub', price:22000, cover:'club-violet-dancer',
    title:['We capture the','rhythm of your','night'], accent:'#6c4cf1',
    summary:'Crowd reactions, DJ sets and the colour of a packed dance floor.',
    includes:['Up to 4 hours of coverage','120+ edited photographs','10 highlights by morning']},
  {id:'birthday', label:'Birthday', price:16000, cover:'birthday-candle-wish',
    title:['We capture the','joy behind every','wish'], accent:'#c2255c',
    summary:'Decor, family photos, the cake and all the fun between candles and confetti.',
    includes:['Up to 3 hours of coverage','80+ edited photographs','Family and group portraits']},
  {id:'portfolio', label:'Portfolio', price:15000, cover:'portrait-cobalt',
    title:['We capture what','makes you feel like','you'], accent:'#1d6ff2',
    summary:'Directed studio portraits for a new role, a casting or a fresh start.',
    includes:['90 minutes in the studio','Two outfit changes','12 retouched portraits']},
  {id:'baby', label:'Baby', price:18000, cover:'baby-peach-blanket',
    title:['We capture the','little things you’ll','treasure'], accent:'#0e7c66',
    summary:'A gentle session at home or in the studio, with room for feeds and naps.',
    includes:['Up to 2 hours with breaks','25 edited photographs','Parent and sibling portraits']},
  {id:'event', label:'Event', price:28000, cover:'event-keynote',
    title:['We capture your','biggest moments','together'], accent:'#9a6b12',
    summary:'Speakers, guests and details from live shows, conferences and celebrations.',
    includes:['Up to 5 hours of coverage','150+ edited photographs','Same-day press selection']}
]

// File stem, shoot type, lightbox caption, alternative text, display ratio.
export const photos = [
  ['wedding-palace-gardens','wedding','A walk after the vows','Newlyweds walking through a palace garden at sunset','4/5'],
  ['portrait-monochrome','portfolio','In profile','Black and white portrait of a man in a dark turtleneck','1'],
  ['club-violet-dancer','nightclub','After midnight','Woman dancing beneath violet lights','3/4'],
  ['baby-peach-blanket','baby','Just arrived','Newborn sleeping in a cream blanket on peach linen','6/5'],
  ['birthday-confetti','birthday','A shower of gold','Girl wearing a birthday crown reaching for confetti','4/5'],
  ['event-concert','event','The encore','Singer performing under amber and teal spotlights','1'],
  ['wedding-bridal-veil','wedding','Under the veil','Bride looking down under a red embroidered veil','4/5'],
  ['portrait-in-motion','portfolio','Suspended','Dancer leaping in a flowing amber dress','1'],
  ['club-dj','nightclub','Behind the decks','DJ facing a dance floor full of purple lasers','6/5'],
  ['birthday-candle-wish','birthday','Make a wish','Guest of honour leaning over a candlelit pink birthday cake','1'],
  ['event-gala','event','Before the doors open','A candlelit ballroom set for dinner','4/5'],
  ['baby-mother','baby','A shared laugh','Mother holding her smiling baby against her cheek','1'],
  ['portrait-cobalt','portfolio','Electric blue','Studio portrait in a cobalt jacket and silver earrings','4/5'],
  ['wedding-garden-embrace','wedding','In full bloom','Laughing bride and groom touching foreheads in a garden of pink roses','1'],
  ['birthday-cake','birthday','Buttercream','Pink birthday cake in afternoon light','4/5'],
  ['baby-first-days','baby','Small steps','Parents cupping a newborn’s feet in their hands','6/5'],
  ['event-keynote','event','Opening remarks','Speaker addressing an audience on a teal stage','6/5'],
  ['club-disco','nightclub','Under the mirror ball','Friends dancing under gold disco balls','4/5'],
  ['wedding-mehndi','wedding','Mehndi','Henna and gold bangles against embroidered pink silk','1']
].map(([file,type,caption,alt,ratio]) => ({file,type,caption,alt,ratio}))
export const portrait = {file:'photographer', alt:`${studio.photographer} holding a camera in the studio`}
export const prints = {file:'studio-prints', alt:'A camera, wedding prints and dried flowers on linen'}
export const featured = ['wedding-palace-gardens','club-violet-dancer','portrait-monochrome','baby-peach-blanket','event-concert','birthday-confetti']
export const pages = {
  index:['Home',`Wedding, portrait and event photographer in ${city}`, `Discover ${name} photography in ${city}. Explore wedding, nightclub, birthday, portrait, baby and event sessions and check your date.`],
  gallery:['Gallery','Photography gallery',`Browse photographs from ${name} by shoot type, from intimate weddings and newborn portraits to concerts and club nights.`],
  packages:['Packages','Photography packages and prices',`Compare starting prices for photography in ${city}, coverage times, edited photos, albums and booking terms at ${name}.`],
  about:['About',`Meet ${studio.photographer}`,`Get to know the photographer behind ${name}, our approach to natural portraits and the areas we cover around ${city}.`],
  contact:['Contact','Contact and bookings',`Ask ${name} about availability for your date, venue and photography plans in ${city} or beyond.`]
}

// Each album has its own URL. The first photograph is the cover.
export const albums = [
  {slug:'garden-vows', type:'wedding', title:'Garden vows',
    story:'The last of the afternoon sun, a few minutes away from the guests and a walk through the palace gardens.',
    files:['wedding-garden-embrace','wedding-mehndi','wedding-bridal-veil','wedding-palace-gardens']},
  {slug:'after-midnight', type:'nightclub', title:'After midnight',
    story:'A night on the dance floor, from the first record to the last flash of the mirror ball.',
    files:['club-dj','club-violet-dancer','club-disco']},
  {slug:'birthday-wishes', type:'birthday', title:'Birthday wishes',
    story:'A family celebration in shades of peach, with confetti for the little ones and candles for the grown-ups.',
    files:['birthday-confetti','birthday-cake','birthday-candle-wish']},
  {slug:'studio-studies', type:'portfolio', title:'Studio studies',
    story:'Three studio portraits exploring bold colour, quiet expressions and the shape of a dress in motion.',
    files:['portrait-cobalt','portrait-monochrome','portrait-in-motion']},
  {slug:'first-days', type:'baby', title:'First days',
    story:'Sleepy mornings at home, tiny feet held in two hands and a smile just for Mum.',
    files:['baby-mother','baby-first-days','baby-peach-blanket']},
  {slug:'opening-night', type:'event', title:'Opening night',
    story:'A look inside the ballroom before guests arrive, the opening address and a live set to close the evening.',
    files:['event-concert','event-gala','event-keynote']}
]
export const reviewPhotos = ['wedding-garden-embrace','portrait-cobalt','baby-mother','club-dj','birthday-confetti','event-keynote']
export const related = {
  wedding:['portfolio','event'], nightclub:['event','portfolio'], birthday:['baby','event'],
  portfolio:['wedding','nightclub'], baby:['birthday','portfolio'], event:['nightclub','birthday']
}
export const galleryPages = {
  albums:['Albums','Photography albums',`Explore individual photography sessions from ${name}, from garden weddings to live performances.`],
  ...Object.fromEntries(albums.map(a=>['album-'+a.slug,[a.title,a.title+' · '+a.type+' photography',a.story]]))
}

