// Last auto-updated: 24 Nov 2026 17:00 WIB
/* ============================================
   KonserIndo — Concert Data & App Logic
   Data: Tempo.co, Billboard, NME, Bandwagon Asia,
   JamBase, tiket.com, loket.com, Weverse, Soompi,
   RRI.co.id, CNBCIndonesia, KapanLagi
   Last updated: July 21, 2026
   ============================================ */

const TODAY = new Date(); // selalu tanggal hari ini

/* ============================================
   ARTIST IMAGES — URL absolut ke domain sendiri
   Naming convention: https://www.list-concert-tour.web.id/images/[id].jpeg
   ============================================ */
const WEB_BASE = 'https://www.list-concert-tour.web.id';
const ARTIST_IMAGES = {
  // ── PAST ──
  'blackpink-deadline-2025':        WEB_BASE + '/images/blackpink-deadline-2025.jpeg?v=2',
  'green-day-jakarta-2025':         WEB_BASE + '/images/green-day-jakarta-2025.jpeg?v=2',
  'ateez-2026':                     WEB_BASE + '/images/ateez-2026.jpeg?v=2',
  'dream-theater-2026':             WEB_BASE + '/images/dream-theater-2026.jpeg?v=2',
  'mcr-hammersonic-2026':           WEB_BASE + '/images/mcr-hammersonic-2026.jpeg?v=5',
  'laufey-jakarta-2026':            WEB_BASE + '/images/laufey-jakarta-2026.jpeg?v=2',
  'exo-exhorizon-jakarta-2026':     WEB_BASE + '/images/exo-exhorizon-jakarta-2026.jpeg?v=2',
  'fforever-jakarta-2026':          WEB_BASE + '/images/fforever-jakarta-2026.jpeg?v=2',
  // ── UPCOMING CONFIRMED ──
  'bts-jakarta-2026':               WEB_BASE + '/images/bts-jakarta-2026.jpeg?v=4',
  'avenged-sevenfold-jakarta-2026': WEB_BASE + '/images/avenged-sevenfold-jakarta-2026.jpeg?v=2',
  'the-weeknd-jakarta-2026':        WEB_BASE + '/images/the-weeknd-jakarta-2026.jpeg?v=2',
  'mcr-jis-2026':                   WEB_BASE + '/images/mcr-jis-2026.jpeg?v=2',
  'the-neighbourhood-jakarta-2026': WEB_BASE + '/images/the-neighbourhood-jakarta-2026.jpeg?v=5',
  'lalala-fest-2026':               WEB_BASE + '/images/lalala-fest-2026.jpeg?v=2',
  'five-sos-jakarta-2026':          WEB_BASE + '/images/five-sos-jakarta-2026.jpeg?v=2',
  'five-sos-jakarta-2026-dec':      WEB_BASE + '/images/five-sos-jakarta-2026.jpeg?v=2',
  'java-jazz-2026':                 WEB_BASE + '/images/java-jazz-2026.jpeg?v=2',
  'bryan-adams-jakarta-2026':       WEB_BASE + '/images/bryan-adams-jakarta-2026.jpeg?v=2',
  'westlife-jakarta-2027':          WEB_BASE + '/images/westlife-jakarta-2027.jpeg?v=2',
  'jaehyun-jakarta-2026':           WEB_BASE + '/images/jaehyun-jakarta-2026.jpeg?v=2',
  // ── NEW CONCERTS ──
  'aespa-jakarta-2026':             WEB_BASE + '/images/aespa-jakarta-2026.jpeg?v=2',
  'nct-wish-jakarta-2026':          WEB_BASE + '/images/nct-wish-jakarta-2026.jpeg?v=2',
  'deep-purple-jakarta-2026':       WEB_BASE + '/images/deep-purple-jakarta-2026.jpeg?v=2',
  'monsta-x-jakarta-2026':          WEB_BASE + '/images/monsta-x-jakarta-2026.jpeg?v=2',
  'treasure-jakarta-2026':          WEB_BASE + '/images/treasure-jakarta-2026.jpeg?v=2',
  'hammersonic-2026':               WEB_BASE + '/images/hammersonic-2026.jpeg?v=2',
  'one-ok-rock-jakarta-2026':       WEB_BASE + '/images/one-ok-rock-jakarta-2026.jpeg?v=4',
  'perses-jakarta-2026':            WEB_BASE + '/images/perses-jakarta-2026.jpeg?v=2',
  'kard-jakarta-2026':              WEB_BASE + '/images/kard-jakarta-2026.jpeg?v=2',
  'the-sounds-project-2026':        WEB_BASE + '/images/the-sounds-project-2026.jpeg?v=2',
  'babymonster-jakarta-2026':       WEB_BASE + '/images/babymonster-jakarta-2026.jpeg?v=2',
  'nancy-ajram-jakarta-2027':       WEB_BASE + '/images/nancy-ajram-jakarta-2027.jpeg?v=2',
  'metallica-jakarta-rumor':        WEB_BASE + '/images/metallica-jakarta-rumor.jpeg?v=2',
  'guns-n-roses-jakarta-2026':      WEB_BASE + '/images/guns-n-roses-jakarta-2026.jpeg?v=2',
  // ── RUMOR ──
  'ariana-grande-jakarta-rumor':    WEB_BASE + '/images/ariana-grande-jakarta-rumor.jpeg?v=5',
  'olivia-rodrigo-jakarta-rumor':   WEB_BASE + '/images/olivia-rodrigo-jakarta-rumor.jpeg?v=2',
  'charlie-puth-jakarta-rumor':     WEB_BASE + '/images/charlie-puth-jakarta-rumor.jpeg?v=2',
  'post-malone-jakarta-rumor':      WEB_BASE + '/images/post-malone-jakarta-rumor.jpeg?v=4',
  'bad-bunny-jakarta-rumor':        WEB_BASE + '/images/bad-bunny-jakarta-rumor.jpeg?v=2',
  'taylor-swift-jakarta-rumor':     WEB_BASE + '/images/taylor-swift-jakarta-rumor.jpeg?v=2',
  'coldplay-jakarta-rumor':         WEB_BASE + '/images/coldplay-jakarta-rumor.jpeg?v=2',
  'ed-sheeran-jakarta-rumor':       WEB_BASE + '/images/ed-sheeran-jakarta-rumor.jpeg?v=2',
  'dua-lipa-jakarta-rumor':         WEB_BASE + '/images/dua-lipa-jakarta-rumor.jpeg?v=2',
  'enhypen-jakarta-2027':           WEB_BASE + '/images/enhypen-jakarta-2027.jpeg?v=4',
  'byeon-woo-seok-jakarta-2026':    WEB_BASE + '/images/byeon-woo-seok-jakarta-2026.jpeg?v=2',
  'kanye-west-jakarta-2026':        WEB_BASE + '/images/kanye-west-jakarta-2026.jpeg?v=2',
  // ── BATCH AUG 2026 ──
  'maroon-5-jakarta-2027':          WEB_BASE + '/images/maroon-5-jakarta-2027.jpeg?v=2',
  'lee-hi-jakarta-2026':            WEB_BASE + '/images/lee-hi-jakarta-2026.jpeg?v=2',
  'ikon-jakarta-2026':              WEB_BASE + '/images/ikon-jakarta-2026.jpeg?v=2',
  'jannabi-jakarta-2026':           WEB_BASE + '/images/jannabi-jakarta-2026.jpeg?v=2',
  'park-ji-hoon-jakarta-2026':      WEB_BASE + '/images/park-ji-hoon-jakarta-2026.jpeg?v=2',
  'u-know-jakarta-2026':            WEB_BASE + '/images/u-know-jakarta-2026.jpeg?v=2',
  'mamamoo-jakarta-2026':           WEB_BASE + '/images/mamamoo-jakarta-2026.jpeg?v=2',
  'tiffany-young-jakarta-2026':     WEB_BASE + '/images/tiffany-young-jakarta-2026.jpeg?v=2',
  'nct-127-jakarta-2026':           WEB_BASE + '/images/nct-127-jakarta-2026.jpeg?v=2',
  'the-rose-jakarta-2026':          WEB_BASE + '/images/the-rose-jakarta-2026.jpeg?v=2',
  'lany-jakarta-2026':              WEB_BASE + '/images/lany-jakarta-2026.jpeg?v=2',
  'simple-plan-jakarta-2026':       WEB_BASE + '/images/simple-plan-jakarta-2026.jpeg?v=2',
  'boynextdoor-jakarta-2026':       WEB_BASE + '/images/boynextdoor-jakarta-2026.jpeg?v=4',
  'why-cant-we-jakarta-2026':       WEB_BASE + '/images/why-cant-we-jakarta-2026.jpeg?v=3',
  'tori-kelly-jakarta-2027':        WEB_BASE + '/images/tori-kelly-jakarta-2027.jpeg?v=3',
  'doh-kyung-soo-jakarta-2026':     WEB_BASE + '/images/doh-kyung-soo-jakarta-2026.jpeg?v=3',
  'joyland-sessions-jakarta-2026':  WEB_BASE + '/images/joyland-sessions-jakarta-2026.jpeg?v=3',
  'dwp-jakarta-2026':               WEB_BASE + '/images/dwp-jakarta-2026.jpeg?v=3',
  'the-script-jakarta-2027':        WEB_BASE + '/images/the-script-jakarta-2027.jpeg?v=3',
  'toto-jakarta-2027':                        WEB_BASE + '/images/toto-jakarta-2027.jpeg?v=4',
  'bigbang-jakarta-2027':                     WEB_BASE + '/images/bigbang-jakarta-2027.jpeg?v=3',
  'boyz-ii-men-dewa-19-jakarta-2026':         WEB_BASE + '/images/boyz-ii-men-dewa-19-jakarta-2026.jpeg?v=3',
  'dimash-qudaibergen-jakarta-2026':          WEB_BASE + '/images/dimash-qudaibergen-jakarta-2026.jpeg?v=3',
  'lalala-fest-jakarta-2027':                 WEB_BASE + '/images/lalala-fest-jakarta-2027.jpeg?v=3',
  'm2m-jakarta-2027':                         WEB_BASE + '/images/m2m-jakarta-2027.jpeg?v=3',
  'lolo-jakarta-2026':                        WEB_BASE + '/images/lolo-jakarta-2026.jpeg?v=3',
  'mitski-jakarta-2026':                      WEB_BASE + '/images/mitski-jakarta-2026.jpeg?v=3',
  'twilite-orchestra-beatles-queen-jakarta-2026':WEB_BASE + '/images/twilite-orchestra-beatles-queen-jakarta-2026.jpeg?v=3',
  'andrea-bocelli-jakarta-2026':              WEB_BASE + '/images/andrea-bocelli-jakarta-2026.jpeg?v=3',
  'bol4-jakarta-2026':                        WEB_BASE + '/images/bol4-jakarta-2026.jpeg?v=3',
  'hwang-in-youp-jakarta-2026':               WEB_BASE + '/images/hwang-in-youp-jakarta-2026.jpeg?v=3',
  'pestapora-2026':                           WEB_BASE + '/images/pestapora-2026.jpeg?v=3',
};

const CONCERTS = [

  {
    id: 'kanye-west-jakarta-2026',
    artist: 'Kanye West (Ye)',
    tour: 'Ye Live Concert Tour 2026',
    genre: 'pop', emoji: '🐻',
    dates: ["24 Oktober 2026"],
    rawDate: new Date('2026-10-24'),
    time: 'TBA',
    venue: 'Stadion Utama Gelora Bung Karno (SUGBK)',
    city: 'Senayan, Jakarta Pusat',
    promotor: 'Raw Vision Collective',
    ticketPlatform: 'yejakarta.com',
    ticketUrl: 'https://yejakarta.com',
    priceRange: 'Rp 1.875.000 – Rp 9.850.000',
    priceMin: 1875000, priceMax: 9850000,
    ticketCategories: [
      { name: 'CAT 4A & 4B (numbered seat)', price: 'Rp 1.875.000' },
      { name: 'CAT 3A & 3B (numbered seat)', price: 'Rp 2.875.000' },
      { name: 'Festival A & B', price: 'Rp 3.500.000' },
      { name: 'CAT 2A & 2B (numbered seat)', price: 'Rp 3.875.000' },
      { name: 'CAT 1A & 1B (numbered seat)', price: 'Rp 4.875.000' },
      { name: 'Super Fans Festival', price: 'Rp 5.850.000' },
      { name: 'VIP East / West (numbered seat)', price: 'Rp 9.850.000' },
    ],
    confirmStatus: 'confirmed', hot: true,
    description: 'Kanye West (Ye) menggelar konser perdana di Indonesia lewat Ye Live in Jakarta, bagian dari Ye Live Concert Tour 2026 bersama Madrid, Algarve, Almaty, New Orleans, dan Chicago. Tiket dijual mulai 29 Juli 2026 pukul 10:00 WIB via yejakarta.com. Harga belum termasuk pajak 10% dan platform fee 6%.',
    sources: ["yejakarta.com", "idntimes.com"],
  },

  {
    id: 'guns-n-roses-jakarta-2026',
    artist: "Guns N' Roses",
    tour: 'World Tour 2026',
    genre: 'rock', emoji: '🎸',
    dates: ["21 November 2026"],
    rawDate: new Date('2026-11-21'),
    time: '17:00 WIB',
    venue: 'Stadion Madya GBK',
    city: 'Senayan, Jakarta Pusat',
    promotor: 'Rajawali Indonesia',
    ticketPlatform: 'TipTip',
    ticketUrl: 'https://tiptip.id/event/1ed94c3e-e5ce-4ff7-a960-95deab84640f',
    priceRange: 'Rp 1.050.000 – Rp 5.500.000',
    priceMin: 1050000, priceMax: 5500000,
    ticketCategories: [
      { name: 'Nightrain Fan Club Presale (2 Jul)', price: 'Rp 1.050.000 – Rp 5.500.000' },
      { name: 'BALE by BTN Presale (16 Jul)', price: 'Rp 1.050.000 – Rp 5.500.000' },
      { name: 'General Sale (30 Jul)', price: 'Rp 1.050.000 – Rp 5.500.000' },
    ],
    confirmStatus: 'confirmed', hot: true,
    description: "Guns N' Roses kembali ke Jakarta dalam rangkaian World Tour 2026. Axl Rose, Slash, dan Duff McKagan tampil di Stadion Madya GBK membawakan hits legendaris seperti Welcome to the Jungle, Sweet Child O' Mine, dan November Rain. Tiket presale via TipTip.",
    sources: ["gnrjakarta.com", "tiptip.id"],
  },

  {
    id: 'blackpink-deadline-2025',
    artist: 'BLACKPINK',
    tour: 'WORLD TOUR <DEADLINE>',
    genre: 'kpop', emoji: '🌸',
    dates: ["1 November 2025", "2 November 2025"],
    rawDate: new Date('2025-11-01'),
    time: '18:00 WIB',
    venue: 'Gelora Bung Karno (GBK) Utama',
    city: 'Senayan, Jakarta Pusat',
    promotor: 'Live Nation Asia',
    ticketPlatform: 'tiket.com',
    ticketUrl: 'https://tiket.com',
    priceRange: 'Rp 1.000.000 – Rp 5.000.000',
    priceMin: 1000000, priceMax: 5000000,
    ticketCategories: [
      { name: 'CAT 4', price: 'Rp 1.000.000' },
      { name: 'CAT 3', price: 'Rp 1.800.000' },
      { name: 'CAT 2', price: 'Rp 2.800.000' },
      { name: 'CAT 1', price: 'Rp 3.800.000' },
      { name: 'VIP', price: 'Rp 5.000.000' },
    ],
    confirmStatus: 'past', hot: false,
    description: 'BLACKPINK sukses menggelar konser DEADLINE di GBK selama 2 malam. Lebih dari 100.000 penonton hadir dan mengubah stadion menjadi pink dome. Salah satu konser K-Pop terbaik dalam sejarah Indonesia.',
    sources: ["weverse.io", "tempo.co", "thejakartapost.com"],
  },

  {
    id: 'fforever-jakarta-2026',
    artist: 'F✦FOREVER (F4 + Ashin)',
    tour: 'F✦FOREVER 1st World Tour',
    genre: 'pop', emoji: '⭐',
    dates: ["29 Mei 2026", "30 Mei 2026"],
    rawDate: new Date('2026-05-29'),
    time: '19:30 WIB',
    venue: 'Indonesia Arena, GBK',
    city: 'Senayan, Jakarta Pusat',
    promotor: 'Color Asia Live',
    ticketPlatform: 'Loket.com',
    ticketUrl: 'https://fforeverindonesia.com',
    priceRange: 'Cek Loket.com',
    priceMin: 0, priceMax: 0,
    ticketCategories: [
      { name: 'Various Categories', price: 'Cek loket.com' },
    ],
    confirmStatus: 'past', hot: false,
    description: 'F4 (Jerry Yan, Van Ness Wu, Vic Chou) bersama Ashin (vokalis Mayday) tampil 2 malam di Indonesia Arena dengan stage eksklusif Four-Point Star. Nostalgia era Meteor Garden untuk jutaan fans Indonesia.',
    sources: ["fforeverindonesia.com", "cnbcindonesia.com"],
  },

  {
    id: 'ateez-2026',
    artist: 'ATEEZ',
    tour: 'ATEEZ 2026 World Tour In Your Fantasy',
    genre: 'kpop', emoji: '🌀',
    dates: ["31 Januari 2026"],
    rawDate: new Date('2026-01-31'),
    time: '19:00 WIB',
    venue: 'ICE BSD City Hall 5 & 6',
    city: 'Tangerang Selatan, Banten',
    promotor: 'AEG Presents Asia',
    ticketPlatform: 'Loket.com',
    ticketUrl: 'https://loket.com',
    priceRange: 'Rp 750.000 – Rp 3.500.000',
    priceMin: 750000, priceMax: 3500000,
    ticketCategories: [
      { name: 'Festival', price: 'Rp 750.000' },
      { name: 'Standing', price: 'Rp 1.200.000' },
      { name: 'CAT 3', price: 'Rp 1.800.000' },
      { name: 'CAT 2', price: 'Rp 2.500.000' },
      { name: 'VIP', price: 'Rp 3.500.000' },
    ],
    confirmStatus: 'past', hot: false,
    description: 'ATEEZ menggebrak ICE BSD dalam tur dunia In Your Fantasy. Penampilan perdana mereka di Jakarta disambut antusias oleh ribuan ATINY Indonesia.',
    sources: ["bandwagon.asia", "chosun.com"],
  },

  {
    id: 'dream-theater-2026',
    artist: 'Dream Theater',
    tour: '40th Anniversary World Tour',
    genre: 'rock', emoji: '🎸',
    dates: ["7 Februari 2026"],
    rawDate: new Date('2026-02-07'),
    time: '20:00 WIB',
    venue: 'Beach City International Stadium',
    city: 'Ancol, Jakarta Utara',
    promotor: 'Mainstager Indonesia',
    ticketPlatform: 'Loket.com',
    ticketUrl: 'https://dreamtheaterjakarta2026.com',
    priceRange: 'Rp 900.000 – Rp 4.500.000',
    priceMin: 900000, priceMax: 4500000,
    ticketCategories: [
      { name: 'Festival B', price: 'Rp 900.000' },
      { name: 'Festival A', price: 'Rp 1.500.000' },
      { name: 'Tribun C', price: 'Rp 2.000.000' },
      { name: 'Tribun B', price: 'Rp 3.000.000' },
      { name: 'VIP', price: 'Rp 4.500.000' },
    ],
    confirmStatus: 'past', hot: false,
    description: 'Dream Theater merayakan 40 tahun berkarya bersama formasi lengkap termasuk Mike Portnoy yang comeback setelah 14 tahun absen.',
    sources: ["dreamtheaterjakarta2026.com", "metaltalk.net"],
  },

  {
    id: 'mcr-hammersonic-2026',
    artist: 'My Chemical Romance',
    tour: 'Hammersonic Festival 2026',
    genre: 'rock', emoji: '🖤',
    dates: ["3 Mei 2026"],
    rawDate: new Date('2026-05-03'),
    time: '20:30 WIB',
    venue: 'Pantai Carnaval Ancol',
    city: 'Jakarta Utara',
    promotor: 'Hammersonic',
    ticketPlatform: 'Loket.com',
    ticketUrl: 'https://loket.com',
    priceRange: 'Rp 950.000 – Rp 2.800.000',
    priceMin: 950000, priceMax: 2800000,
    ticketCategories: [
      { name: '1-Day Pass', price: 'Rp 950.000' },
      { name: '2-Day Pass', price: 'Rp 1.700.000' },
      { name: 'VIP 1-Day', price: 'Rp 1.800.000' },
      { name: 'VIP 2-Day', price: 'Rp 2.800.000' },
    ],
    confirmStatus: 'past', hot: false,
    description: 'MCR headliner Hammersonic 2026. Membawakan hits legendaris Welcome to the Black Parade dan Helena di hadapan ribuan fans.',
    sources: ["tempo.co", "nme.com", "kerrang.com"],
  },

  {
    id: 'laufey-jakarta-2026',
    artist: 'Laufey',
    tour: 'A Matter of Time Tour',
    genre: 'jazz', emoji: '🌸',
    dates: ["23 Mei 2026"],
    rawDate: new Date('2026-05-23'),
    time: '20:00 WIB',
    venue: 'NICE PIK2',
    city: 'Pantai Indah Kapuk 2, Tangerang',
    promotor: 'Ismaya Live',
    ticketPlatform: 'Loket.com',
    ticketUrl: 'https://laufeyjakarta.com',
    priceRange: 'Rp 850.000 – Rp 3.200.000',
    priceMin: 850000, priceMax: 3200000,
    ticketCategories: [
      { name: 'GA', price: 'Rp 850.000' },
      { name: 'Tribune', price: 'Rp 1.400.000' },
      { name: 'CAT 2', price: 'Rp 2.000.000' },
      { name: 'CAT 1', price: 'Rp 2.600.000' },
      { name: 'VIP', price: 'Rp 3.200.000' },
    ],
    confirmStatus: 'past', hot: false,
    description: 'Grammy Award-winning Laufey membawa A Matter of Time Tour ke Jakarta setelah sold out di Singapore. Memukau fans dengan nuansa jazz dan orkestra live.',
    sources: ["tempo.co", "laufeyjakarta.com"],
  },

  {
    id: 'java-jazz-2026',
    artist: 'Java Jazz Festival 2026',
    tour: 'myBCA International Java Jazz Festival',
    genre: 'jazz', emoji: '🎷',
    dates: ["29 Mei 2026", "30 Mei 2026", "31 Mei 2026"],
    rawDate: new Date('2026-05-29'),
    time: '15:00 – 01:00 WIB',
    venue: 'NICE PIK2',
    city: 'Pantai Indah Kapuk 2, Tangerang',
    promotor: 'Java Festival Production',
    ticketPlatform: 'jfp.events',
    ticketUrl: 'https://jfp.events',
    priceRange: 'Cek jfp.events',
    priceMin: 0, priceMax: 0,
    ticketCategories: [
      { name: 'Daily Pass', price: 'Cek jfp.events' },
      { name: '3 Days Pass', price: 'Cek jfp.events' },
      { name: 'VIP Package', price: 'Cek jfp.events' },
    ],
    lineup: ["Jon Batiste", "Wave to Earth", "Ella Mai", "Daniel Caesar", "Dave Koz & Summer Horns", "Lisa Simone", "Thee Sacred Souls", "Earth Wind & Fire by Al McKay"],
    confirmStatus: 'past', hot: false,
    description: 'Festival jazz terbesar Asia. Lineup 2026: Jon Batiste (Grammy x8), Wave to Earth, Ella Mai, Daniel Caesar, Dave Koz & Summer Horns, Lisa Simone, Earth Wind & Fire by Al McKay.',
    sources: ["thejakartapost.com", "indiplomacy.com", "javajazzfestival.com"],
  },

  {
    id: 'green-day-jakarta-2025',
    artist: 'Green Day',
    tour: 'The Saviors Tour (Hammersonic 10th Anniversary)',
    genre: 'rock', emoji: '🟢',
    dates: ["15 Februari 2025"],
    rawDate: new Date('2025-02-15'),
    time: '21:00 WIB',
    venue: 'Pantai Carnaval Ancol',
    city: 'Jakarta Utara',
    promotor: 'Hammersonic / Rajawali Indonesia',
    ticketPlatform: 'Loket.com',
    ticketUrl: 'https://loket.com',
    priceRange: 'Rp 850.000 – Rp 2.500.000',
    priceMin: 850000, priceMax: 2500000,
    ticketCategories: [
      { name: '1-Day Pass', price: 'Rp 850.000' },
      { name: 'VIP 1-Day', price: 'Rp 1.800.000' },
      { name: 'VIP 2-Day', price: 'Rp 2.500.000' },
    ],
    confirmStatus: 'past', hot: false,
    description: 'Green Day kembali ke Jakarta setelah 29 tahun absen! Headliner Hammersonic ke-10 di Carnaval Ancol. Billie Joe Armstrong cs membawakan Basket Case, American Idiot, dan Boulevard of Broken Dreams.',
    sources: ["greendayauthority.com", "tempo.co"],
  },

  {
    id: 'exo-exhorizon-jakarta-2026',
    artist: 'EXO',
    tour: 'EXO PLANET #6 EXhOrizon',
    genre: 'kpop', emoji: '🌌',
    dates: ["6 Juni 2026", "7 Juni 2026"],
    rawDate: new Date('2026-06-06'),
    time: '19:00 WIB',
    venue: 'Indonesia Arena, GBK',
    city: 'Senayan, Jakarta Pusat',
    promotor: 'Dyandra Global Edutainment',
    ticketPlatform: 'Loket.com',
    ticketUrl: 'https://loket.com',
    priceRange: 'Rp 1.550.000 – Rp 5.000.000',
    priceMin: 1550000, priceMax: 5000000,
    ticketCategories: [
      { name: 'CAT 4', price: 'Rp 1.550.000' },
      { name: 'CAT 3', price: 'Rp 2.200.000' },
      { name: 'CAT 2', price: 'Rp 3.000.000' },
      { name: 'CAT 1', price: 'Rp 3.800.000' },
      { name: 'VIP', price: 'Rp 5.000.000' },
    ],
    confirmStatus: 'past', hot: false,
    description: 'EXO kembali ke Jakarta dalam tur EXhOrizon selama 2 malam di Indonesia Arena. Lima member tampil memukau di hadapan ribuan EXO-L Indonesia.',
    sources: ["cnbcindonesia.com", "kapanlagi.com"],
  },

  {
    id: 'avenged-sevenfold-jakarta-2026',
    artist: 'Avenged Sevenfold (A7X)',
    tour: 'Asia Tour 2026',
    genre: 'rock', emoji: '💀',
    dates: ["10 Oktober 2026"],
    rawDate: new Date('2026-10-10'),
    time: '19:00 WIB',
    venue: 'Jakarta International Stadium (JIS)',
    city: 'Tanjung Priok, Jakarta Utara',
    promotor: 'Mainstager Indonesia',
    ticketPlatform: 'Loket.com',
    ticketUrl: 'https://loket.com',
    priceRange: 'Rp 665.000 – Rp 2.550.000',
    priceMin: 665000, priceMax: 2550000,
    ticketCategories: [
      { name: 'Festival', price: 'Rp 665.000' },
      { name: 'Tribune D', price: 'Rp 800.000' },
      { name: 'Tribune C', price: 'Rp 1.000.000' },
      { name: 'Tribune B', price: 'Rp 1.350.000' },
      { name: 'Tribune A', price: 'Rp 1.750.000' },
      { name: 'Pit', price: 'Rp 2.000.000' },
      { name: 'VIP', price: 'Rp 2.550.000' },
    ],
    confirmStatus: 'confirmed', hot: true,
    description: 'Avenged Sevenfold kembali ke Indonesia setelah lebih dari satu dekade! M. Shadows, Synyster Gates, Zacky Vengeance, Johnny Christ & Brooks Wackerman tampil di JIS.',
    sources: ["rri.co.id", "bandwagon.asia", "avengedsevenfold.com"],
  },

  {
    id: 'bryan-adams-jakarta-2026',
    artist: 'Bryan Adams & Ari Lasso',
    tour: 'Roll with the Punches',
    genre: 'rock', emoji: '🎸',
    dates: ["3 Februari 2026"],
    rawDate: new Date('2026-02-03'),
    time: '19:30 WIB',
    venue: 'Beach City International Stadium',
    city: 'Ancol, Jakarta Utara',
    promotor: 'Rajawali Indonesia',
    ticketPlatform: 'FASTicket.id',
    ticketUrl: 'https://bryanadamsjakarta.com',
    priceRange: 'Rp 1.150.000 – Rp 3.750.000',
    priceMin: 1150000, priceMax: 3750000,
    ticketCategories: [
      { name: 'CAT 3 A/B/C (Seating)', price: 'Rp 1.150.000' },
      { name: 'CAT 1 (Festival)', price: 'Rp 1.500.000' },
      { name: 'CAT 2 (Festival)', price: 'Rp 2.750.000' },
      { name: 'VIP (Seating)', price: 'Rp 3.750.000' },
    ],
    confirmStatus: 'past', hot: false,
    description: 'Bryan Adams membawa Roll with the Punches Tour ke Jakarta di Beach City International Stadium. Ari Lasso hadir sebagai special guest. Harga belum termasuk pajak 10% dan admin 5%.',
    sources: ["bryanadamsjakarta.com", "idntimes.com", "fasticket.id"],
  },

  {
    id: 'the-neighbourhood-jakarta-2026',
    artist: 'The Neighbourhood',
    tour: 'THE WOURLD TOUR',
    genre: 'pop', emoji: '🖤',
    dates: ["18 Juli 2026"],
    rawDate: new Date('2026-07-18'),
    time: '20:00 WIB',
    venue: 'Istora Senayan',
    city: 'Senayan, Jakarta Selatan',
    promotor: 'iMe Indonesia',
    ticketPlatform: 'Loket.com',
    ticketUrl: 'https://loket.com',
    priceRange: 'Rp 750.000 – Rp 2.800.000',
    priceMin: 750000, priceMax: 2800000,
    ticketCategories: [
      { name: 'Tribune', price: 'Rp 750.000' },
      { name: 'CAT 2', price: 'Rp 1.200.000' },
      { name: 'CAT 1', price: 'Rp 1.800.000' },
      { name: 'Pit / GA', price: 'Rp 2.200.000' },
      { name: 'VIP', price: 'Rp 2.800.000' },
    ],
    confirmStatus: 'past', hot: false,
    description: 'The Neighbourhood (The NBHD) membawa THE WOURLD TOUR ke Jakarta, stop final Asia Tenggara mereka. Terkenal dengan Sweater Weather, Stargazing, dan Afraid.',
    sources: ["songkick.com", "everythingindo.com"],
  },

  {
    id: 'lalala-fest-2026',
    artist: 'LaLaLa Festival 2026',
    tour: 'LaLaLa Fest 10th Anniversary',
    genre: 'indie', emoji: '🌈',
    dates: ["22 Agustus 2026", "23 Agustus 2026"],
    rawDate: new Date('2026-08-22'),
    time: '12:00 – 23:00 WIB',
    venue: 'JIEXPO Kemayoran',
    city: 'Kemayoran, Jakarta Pusat',
    promotor: 'LaLaLa Entertainment',
    ticketPlatform: 'Loket.com',
    ticketUrl: 'https://lalalafest.com',
    priceRange: 'Rp 600.000 – Rp 2.500.000',
    priceMin: 600000, priceMax: 2500000,
    ticketCategories: [
      { name: '1-Day Pass', price: 'Rp 600.000' },
      { name: '2-Day Pass', price: 'Rp 1.100.000' },
      { name: 'VIP 1-Day', price: 'Rp 1.400.000' },
      { name: 'VIP 2-Day', price: 'Rp 2.500.000' },
    ],
    lineup: ["Steve Lacy", "Rex Orange County", "The Flaming Lips", "Two Door Cinema Club", "Kodaline", "HONNE", "BE:FIRST", "Astrid S", "Jordan Rakei", "Matt Maltese", "Flo"],
    confirmStatus: 'confirmed', hot: true,
    description: 'Festival indie-pop terbesar Indonesia! Headliners: Steve Lacy, Rex Orange County, The Flaming Lips, Two Door Cinema Club, Kodaline, HONNE, BE:FIRST.',
    sources: ["lalalafest.com", "tokyohive.com", "billboardphilippines.com"],
  },

  {
    id: 'five-sos-jakarta-2026',
    artist: '5 Seconds of Summer (5SOS)',
    tour: 'EVERYONE\'S A STAR! World Tour',
    genre: 'pop', emoji: '⭐',
    dates: ["14 November 2026"],
    rawDate: new Date('2026-11-14'),
    time: 'TBA',
    venue: 'Indonesia Arena, GBK',
    city: 'Senayan, Jakarta Pusat',
    promotor: 'Live Nation Asia',
    ticketPlatform: '5sosjakarta.com',
    ticketUrl: 'https://5sosjakarta.com',
    priceRange: 'Rp 910.000 – Rp 5.000.000',
    priceMin: 910000, priceMax: 5000000,
    ticketCategories: [
      { name: 'CAT 4 (Numbered Seating)', price: 'Rp 910.000' },
      { name: 'CAT 3 (Numbered Seating)', price: 'Rp 1.320.000' },
      { name: 'CAT 2 (Numbered Seating)', price: 'Rp 1.630.000' },
      { name: 'GA (Standing w/ Queue Number)', price: 'Rp 1.950.000' },
      { name: 'CAT 1 (Numbered Seating)', price: 'Rp 2.140.000' },
      { name: 'GA VIP No.1 Obsession Package (Standing)', price: 'Rp 3.950.000' },
      { name: 'CAT 1 VIP No.1 Obsession Seat Package', price: 'Rp 4.140.000' },
      { name: 'VIP Box No.1 Obsession Seat Package', price: 'Rp 5.000.000' },
    ],
    confirmStatus: 'confirmed', hot: true,
    description: '5 Seconds of Summer kembali ke Indonesia dalam EVERYONE\'S A STAR! World Tour di Indonesia Arena GBK, 14 November 2026.',
    sources: ["5sosjakarta.com", "livenation.sg"],
  },

  {
    id: 'enhypen-jakarta-2027',
    artist: 'ENHYPEN',
    tour: 'BLOOD SAGA World Tour',
    genre: 'kpop', emoji: '🩸',
    dates: ["23 Januari 2027"],
    rawDate: new Date('2027-01-23'),
    time: 'TBA',
    venue: 'Jakarta International Stadium (JIS)',
    city: 'Jakarta Utara',
    promotor: 'TBA',
    ticketPlatform: 'Loket',
    ticketUrl: 'https://enhypeninjakarta.com',
    priceRange: 'Belum diumumkan',
    priceMin: 0, priceMax: 0,
    ticketCategories: [
      { name: 'Semua kategori', price: 'Belum diumumkan' },
    ],
    confirmStatus: 'confirmed', hot: true,
    description: 'ENHYPEN membawa BLOOD SAGA World Tour ke Jakarta International Stadium. Penjualan tiket lewat Loket dibuka sejak 13 Juli 2026.',
    sources: ["weverse.io", "jadwalkonser.id"],
  },

  {
    id: 'byeon-woo-seok-jakarta-2026',
    artist: 'Byeon Woo-seok',
    tour: '2026 Fan Meeting Tour The Secret Library',
    genre: 'kpop', emoji: '📚',
    dates: ["TBA – Late 2026 / Early 2027"],
    rawDate: new Date('2026-11-01'),
    time: 'TBA',
    venue: 'TBA',
    city: 'Jakarta',
    promotor: 'TBA',
    ticketPlatform: 'TBA',
    ticketUrl: 'https://instagram.com/varoentertainment',
    priceRange: 'Belum diumumkan',
    priceMin: 0, priceMax: 0,
    ticketCategories: [
      { name: 'Semua kategori', price: 'Belum diumumkan' },
    ],
    confirmStatus: 'rumor', hot: true,
    rumorDetail: 'VARO Entertainment mengumumkan tur Asia The Secret Library per 9 Juni 2026 dengan Jakarta sebagai salah satu stop. Tanggal & venue spesifik BELUM diumumkan.',
    description: 'Aktor Korea Byeon Woo-seok (Lovely Runner) fan meeting tur Asia 2026. Jakarta masuk daftar kota bersama Seoul, Bangkok, Yokohama, Taipei, Singapore, Manila, Hong Kong.',
    sources: ["chosun.com", "gmanetwork.com"],
  },

  {
    id: 'dua-lipa-jakarta-rumor',
    artist: 'Dua Lipa',
    tour: 'Reschedule Radical Optimism / New Tour',
    genre: 'pop', emoji: '💃',
    dates: ["TBA – 2026/2027"],
    rawDate: new Date('2027-01-01'),
    time: 'TBA',
    venue: 'TBA',
    city: 'Jakarta',
    promotor: 'TBA',
    ticketPlatform: 'TBA',
    ticketUrl: 'https://dualipa.com',
    priceRange: 'Belum diumumkan',
    priceMin: 0, priceMax: 0,
    ticketCategories: [
      { name: 'Semua kategori', price: 'TBA' },
    ],
    confirmStatus: 'rumor', hot: false,
    rumorDetail: 'Dua Lipa cancel konser Jakarta (9 Nov 2024) menit terakhir karena unsafe staging. Belum ada pengumuman resmi reschedule atau konser baru.',
    description: 'Dua Lipa cancel saat hendak tampil di Indonesia Arena (Nov 2024). Fans Indonesia berharap ia kembali. Hingga kini belum ada konfirmasi.',
    sources: ["bandwagon.asia", "deadline.com"],
  },

  {
    id: 'the-weeknd-jakarta-2026',
    artist: 'The Weeknd',
    tour: 'After Hours Til Dawn Stadium Tour Asia',
    genre: 'pop', emoji: '🌙',
    dates: ["26 September 2026", "27 September 2026"],
    rawDate: new Date('2026-09-26'),
    time: '19:00 WIB',
    venue: 'Jakarta International Stadium (JIS)',
    city: 'Tanjung Priok, Jakarta Utara',
    promotor: 'Live Nation Asia',
    ticketPlatform: 'Live Nation',
    ticketUrl: 'https://www.livenation.com',
    priceRange: 'Rp 1.000.000 – Rp 5.500.000',
    priceMin: 1000000, priceMax: 5500000,
    ticketCategories: [
      { name: 'Tribune D', price: 'Rp 1.000.000' },
      { name: 'Tribune C', price: 'Rp 1.600.000' },
      { name: 'Tribune B', price: 'Rp 2.200.000' },
      { name: 'Tribune A', price: 'Rp 3.000.000' },
      { name: 'Pit Standing', price: 'Rp 3.800.000' },
      { name: 'VIP Package', price: 'Rp 5.500.000' },
    ],
    confirmStatus: 'confirmed', hot: true,
    description: 'The Weeknd membawa tur stadion After Hours Til Dawn ke Jakarta 2 malam di JIS. Leg final dari salah satu tur paling sukses dalam sejarah musik dunia.',
    sources: ["karlobag.eu", "billboard.com", "afterhourstildawntour2026.com"],
  },

  {
    id: 'mcr-jis-2026',
    artist: 'My Chemical Romance',
    tour: 'Long Live the Black Parade Asia Tour',
    genre: 'rock', emoji: '🖤',
    dates: ["22 November 2026"],
    rawDate: new Date('2026-11-22'),
    time: '19:00 WIB',
    venue: 'Indonesia Arena, GBK',
    city: 'Senayan, Jakarta Pusat',
    promotor: 'iMe Indonesia',
    ticketPlatform: 'tiket.com',
    ticketUrl: 'https://www.tiket.com/en-us/to-do/my-chemical-romance-live-in-jakarta-2026',
    priceRange: 'Rp 850.000 – Rp 4.000.000',
    priceMin: 850000, priceMax: 4000000,
    ticketCategories: [
      { name: 'Tribune D', price: 'Rp 850.000' },
      { name: 'Tribune C', price: 'Rp 1.200.000' },
      { name: 'Tribune B', price: 'Rp 1.800.000' },
      { name: 'Tribune A', price: 'Rp 2.500.000' },
      { name: 'Pit Standing', price: 'Rp 3.000.000' },
      { name: 'VIP', price: 'Rp 4.000.000' },
    ],
    confirmStatus: 'confirmed', hot: true,
    description: 'MCR kembali ke Jakarta untuk konser standalone penuh di Indonesia Arena GBK! Bagian dari tur Long Live the Black Parade. Konser penuh 2+ jam dengan seluruh katalog hits.',
    sources: ["tiket.com", "mcrjakarta.com", "thebeat.asia"],
  },

  {
    id: 'bts-jakarta-2026',
    artist: 'BTS',
    tour: 'BTS World Tour ARIRANG',
    genre: 'kpop', emoji: '💜',
    dates: ["26 Desember 2026", "27 Desember 2026", "29 Desember 2026"],
    rawDate: new Date('2026-12-26'),
    endDate: new Date('2026-12-29'),
    time: '18:00 WIB',
    venue: 'Gelora Bung Karno (GBK) Utama',
    city: 'Senayan, Jakarta Pusat',
    promotor: 'iMe Indonesia',
    ticketPlatform: 'btsworldtourofficial.com',
    ticketUrl: 'https://btsworldtourofficial.com',
    priceRange: 'Rp 1.800.000 – Rp 4.500.000',
    priceMin: 1800000, priceMax: 4500000,
    ticketCategories: [
      { name: 'CAT 4 (Tribune)', price: 'Rp 1.800.000' },
      { name: 'CAT 3 (Tribune)', price: 'Rp 2.500.000' },
      { name: 'CAT 2 (Pit)', price: 'Rp 3.200.000' },
      { name: 'CAT 1 (Floor)', price: 'Rp 3.800.000' },
      { name: 'Soundcheck VIP', price: 'Rp 4.500.000' },
    ],
    confirmStatus: 'confirmed', hot: true,
    description: 'BTS kembali ke Jakarta setelah 4 tahun! Tur ARIRANG hadir dengan stage 360 derajat revolusioner di GBK Utama selama 3 malam (26, 27, dan 29 Desember). General on-sale via btsworldtourofficial.com.',
    sources: ["tempo.co", "billboard.com", "ndtvprofit.com", "weverse.io"],
  },

  {
    id: 'aespa-jakarta-2026',
    artist: 'aespa',
    tour: 'Live Tour: SYNK: aeXIS LINE',
    genre: 'kpop', emoji: '🤖',
    dates: ["4 April 2026"],
    rawDate: new Date('2026-04-04'),
    time: 'TBA',
    venue: 'ICE BSD City',
    city: 'BSD City, Tangerang Selatan',
    promotor: 'Belum diumumkan',
    ticketPlatform: 'TBA',
    ticketUrl: 'https://www.loket.com/event?keyword=aespa+Jakarta',
    priceRange: 'Belum diumumkan',
    priceMin: 0, priceMax: 0,
    ticketCategories: [
      { name: 'Semua kategori', price: 'Belum diumumkan' },
    ],
    confirmStatus: 'past', hot: true,
    description: 'aespa menggelar Live Tour: SYNK: aeXIS LINE di ICE BSD City, Tangerang Selatan pada 4 April 2026. Konser perdana aespa di Indonesia yang telah lama ditunggu-tunggu oleh MY (fandom aespa).',
    sources: ["kapanlagi.com"],
  },

  {
    id: 'ed-sheeran-jakarta-rumor',
    artist: 'Ed Sheeran',
    tour: 'LOOP Tour',
    genre: 'pop', emoji: '🎶',
    dates: ["TBA – 2026 (pernah dibatalkan, janji kembali)"],
    rawDate: new Date('2026-10-01'),
    time: 'TBA',
    venue: 'TBA',
    city: 'Jakarta',
    promotor: 'TBA',
    ticketPlatform: 'TBA',
    ticketUrl: 'https://edsheeran.com',
    priceRange: 'Belum diumumkan',
    priceMin: 0, priceMax: 0,
    ticketCategories: [
      { name: 'Semua kategori', price: 'TBA' },
    ],
    confirmStatus: 'rumor', hot: false,
    rumorDetail: 'Ed Sheeran pernah cancel konser Jakarta dan berjanji kembali. LOOP Tour 2026 fokus ke Australia, NZ, dan Amerika. Indonesia belum masuk jadwal resmi.',
    description: 'Ed Sheeran dalam LOOP Tour 2026. Belum ada tanggal resmi untuk Indonesia namun rumor kuat berdasarkan janji untuk kembali.',
    sources: ["coconuts.co", "wikipedia.org"],
  },

  {
    id: 'coldplay-jakarta-rumor',
    artist: 'Coldplay',
    tour: 'Music of the Spheres World Tour (Potential Return)',
    genre: 'pop', emoji: '🪐',
    dates: ["TBA – 2027 (kemungkinan)"],
    rawDate: new Date('2027-01-01'),
    time: 'TBA',
    venue: 'TBA (kemungkinan GBK)',
    city: 'Jakarta',
    promotor: 'TBA',
    ticketPlatform: 'TBA',
    ticketUrl: 'https://coldplay.com',
    priceRange: 'Belum diumumkan',
    priceMin: 0, priceMax: 0,
    ticketCategories: [
      { name: 'Semua kategori', price: 'TBA' },
    ],
    confirmStatus: 'rumor', hot: true,
    rumorDetail: 'Coldplay pause tur setelah Wembley Sep 2025, restart 2027. Konser Jakarta 2023 sangat sukses. Spekulasi return 2027 sangat kuat. BELUM ada konfirmasi resmi.',
    description: 'Setelah konser fenomenal di GBK (2023), Coldplay dirumorkan kembali untuk leg 2027. Indonesia jadi kandidat terkuat karena antusiasme fans yang luar biasa.',
    sources: ["wikipedia.org", "coldplaytour.org"],
  },

  // ── RUMOR BARU ──

  {
    id: 'ariana-grande-jakarta-rumor',
    artist: 'Ariana Grande',
    tour: 'TBA',
    genre: 'pop', emoji: '🌙',
    dates: ["TBA"],
    rawDate: new Date('2027-06-01'),
    time: 'TBA',
    venue: 'TBA',
    city: 'Jakarta',
    promotor: 'TBA',
    ticketPlatform: 'TBA',
    ticketUrl: 'https://arianagrande.com',
    priceRange: 'Belum diumumkan',
    priceMin: 0, priceMax: 0,
    ticketCategories: [{ name: 'Semua kategori', price: 'TBA' }],
    confirmStatus: 'rumor', hot: true,
    rumorDetail: 'Ariana Grande masuk radar tur Asia namun belum ada konfirmasi resmi dari promotor lokal untuk tanggal di Indonesia.',
    description: 'Ariana Grande dirumorkan akan mampir ke Indonesia sebagai bagian dari tur Asia mendatang. Belum ada konfirmasi resmi.',
    sources: ["kapanlagi.com"],
  },

  {
    id: 'olivia-rodrigo-jakarta-rumor',
    artist: 'Olivia Rodrigo',
    tour: 'TBA',
    genre: 'pop', emoji: '💔',
    dates: ["TBA"],
    rawDate: new Date('2027-03-01'),
    time: 'TBA',
    venue: 'TBA',
    city: 'Jakarta',
    promotor: 'TBA',
    ticketPlatform: 'TBA',
    ticketUrl: 'https://oliviarodrigo.com',
    priceRange: 'Belum diumumkan',
    priceMin: 0, priceMax: 0,
    ticketCategories: [{ name: 'Semua kategori', price: 'TBA' }],
    confirmStatus: 'rumor', hot: true,
    rumorDetail: 'Olivia Rodrigo masuk daftar radar tur Asia namun belum dikonfirmasi resmi oleh promotor lokal untuk Indonesia.',
    description: 'Olivia Rodrigo dirumorkan akan tur ke Asia termasuk Indonesia. Belum ada tanggal atau venue resmi.',
    sources: ["kapanlagi.com"],
  },

  {
    id: 'charlie-puth-jakarta-rumor',
    artist: 'Charlie Puth',
    tour: 'TBA',
    genre: 'pop', emoji: '🎹',
    dates: ["TBA"],
    rawDate: new Date('2027-02-01'),
    time: 'TBA',
    venue: 'TBA',
    city: 'Jakarta',
    promotor: 'TBA',
    ticketPlatform: 'TBA',
    ticketUrl: 'https://charlieputh.com',
    priceRange: 'Belum diumumkan',
    priceMin: 0, priceMax: 0,
    ticketCategories: [{ name: 'Semua kategori', price: 'TBA' }],
    confirmStatus: 'rumor', hot: false,
    rumorDetail: 'Charlie Puth masuk radar tur Asia namun belum dikonfirmasi resmi untuk Indonesia.',
    description: 'Charlie Puth dirumorkan akan menggelar konser di Indonesia. Belum ada konfirmasi resmi.',
    sources: ["kapanlagi.com"],
  },

  {
    id: 'post-malone-jakarta-rumor',
    artist: 'Post Malone',
    tour: 'TBA',
    genre: 'pop', emoji: '🤠',
    dates: ["TBA"],
    rawDate: new Date('2027-04-01'),
    time: 'TBA',
    venue: 'TBA',
    city: 'Jakarta',
    promotor: 'TBA',
    ticketPlatform: 'TBA',
    ticketUrl: 'https://postmalone.com',
    priceRange: 'Belum diumumkan',
    priceMin: 0, priceMax: 0,
    ticketCategories: [{ name: 'Semua kategori', price: 'TBA' }],
    confirmStatus: 'rumor', hot: false,
    rumorDetail: 'Post Malone masuk radar tur Asia namun belum dikonfirmasi resmi untuk Indonesia.',
    description: 'Post Malone dirumorkan akan tur ke Asia termasuk Indonesia. Belum ada tanggal atau venue resmi.',
    sources: ["kapanlagi.com"],
  },

  {
    id: 'kard-jakarta-2026',
    artist: 'KARD',
    tour: 'KARD 2026 WORLD TOUR "DRIFT"',
    genre: 'kpop', emoji: '🃏',
    dates: ["27 Juni 2026"],
    rawDate: new Date('2026-06-27'),
    time: '19:30 WIB',
    venue: 'Basket Hall GBK Senayan',
    city: 'Senayan, Jakarta Pusat',
    promotor: 'DSP Media',
    ticketPlatform: 'TBA',
    ticketUrl: 'https://www.loket.com/event?keyword=KARD+Jakarta',
    priceRange: 'Belum diumumkan',
    priceMin: 0, priceMax: 0,
    ticketCategories: [{ name: 'Semua kategori', price: 'Belum diumumkan' }],
    confirmStatus: 'past', hot: true,
    description: 'KARD (BM, J.Seph, Jeon Somin, Jeon Jiwoo) membawa DRIFT World Tour ke Jakarta pada 27 Juni 2026 di Basket Hall GBK Senayan. Co-ed K-Pop group yang dikenal dengan perpaduan K-Pop, R&B, dan Hip-Hop fusion.',
    sources: ["chosun.com", "indonesiaexpat.id", "koreajoongangdaily.joins.com"],
    lineup: ['BM', 'J.Seph', 'Jeon Somin', 'Jeon Jiwoo'],
  },

  {
    id: 'the-sounds-project-2026',
    artist: 'The Sounds Project Vol. 9',
    tour: 'The Sounds Project 2026: Beyond Memories',
    genre: 'indie', emoji: '🎪',
    dates: ["7 Agustus 2026", "8 Agustus 2026", "9 Agustus 2026"],
    rawDate: new Date('2026-08-07'),
    time: 'TBA',
    venue: 'Ecovention & Ecopark Ancol',
    city: 'Ancol, Jakarta Utara',
    promotor: 'TBA',
    ticketPlatform: 'TBA',
    ticketUrl: 'https://www.loket.com/event?keyword=The+Sounds+Project+2026',
    priceRange: 'Belum diumumkan',
    priceMin: 0, priceMax: 0,
    ticketCategories: [{ name: 'Semua kategori', price: 'Belum diumumkan' }],
    lineup: ['Neck Deep', 'JET', 'Nusantara Beat', 'Pamungkas', 'Rizky Febian', 'JUICY LUICY', 'For Revenge', 'Barasuara', 'Lomba Sihir', 'Adrian Khalif', 'Perunggu', 'The Panturas', 'Kangen Band'],
    confirmStatus: 'past', hot: false,
    description: 'The Sounds Project Vol. 9: Beyond Memories berlangsung 3 hari di Ecovention & Ecopark Ancol. Lineup internasional: Neck Deep, JET, Nusantara Beat, bersama deretan artis lokal terbaik Indonesia.',
    sources: ["thesoundsproject.com", "idntimes.com", "frontstagefestivals.com"],
  },

  {
    id: 'babymonster-jakarta-2026',
    artist: 'BABYMONSTER',
    tour: '2026-27 BABYMONSTER WORLD TOUR [춤 (CHOOM)]',
    genre: 'kpop', emoji: '👾',
    dates: ["17 Oktober 2026"],
    rawDate: new Date('2026-10-17'),
    time: '18:30 WIB',
    venue: 'Indonesia Arena, GBK',
    city: 'Senayan, Jakarta Pusat',
    promotor: 'Live Nation & TEM Presents',
    ticketPlatform: 'Tiket.com / babymonsterinjakarta2026.com',
    ticketUrl: 'https://babymonsterinjakarta2026.com',
    priceRange: 'Belum diumumkan',
    priceMin: 0, priceMax: 0,
    ticketCategories: [{ name: 'Semua kategori (via Tiket.com)', price: 'Cek babymonsterinjakarta2026.com' }],
    confirmStatus: 'confirmed', hot: true,
    description: 'BABYMONSTER (YG Entertainment) menggelar 2026-27 WORLD TOUR [춤 (CHOOM)] di Indonesia Arena GBK pada 17 Oktober 2026. Show starts 6:30 PM. Tiket via babymonsterinjakarta2026.com dan Tiket.com. Dipromosikan oleh Live Nation dan TEM Presents.',
    sources: ["babymonsterinjakarta2026.com", "weverse.io", "ygfamily.com"],
    lineup: ['Rami', 'Pharita', 'Asa', 'Rora', 'Chiquita', 'Ruka', 'Ahyeon'],
  },

  {
    id: 'nancy-ajram-jakarta-2027',
    artist: 'Nancy Ajram',
    tour: 'Nancy Ajram Live in Jakarta 2027',
    genre: 'pop', emoji: '🌟',
    dates: ["30 Januari 2027"],
    rawDate: new Date('2027-01-30'),
    time: 'TBA',
    venue: 'Istora Senayan',
    city: 'Senayan, Jakarta Selatan',
    promotor: 'Rajawali Indonesia Concert',
    ticketPlatform: 'TBA',
    ticketUrl: 'https://www.loket.com/event?keyword=Nancy+Ajram+Jakarta',
    priceRange: 'Belum diumumkan',
    priceMin: 0, priceMax: 0,
    ticketCategories: [{ name: 'Semua kategori', price: 'Belum diumumkan' }],
    confirmStatus: 'confirmed', hot: true,
    description: 'Nancy Ajram, superstar pop Arab terbesar, tampil di Istora Senayan Jakarta pada 30 Januari 2027. Diumumkan oleh Rajawali Indonesia Concert via Instagram.',
    sources: ["instagram.com/rajawaliindonesia"],
    lineup: ['Nancy Ajram'],
  },

  {
    id: 'metallica-jakarta-rumor',
    artist: 'Metallica',
    tour: 'TBA',
    genre: 'rock', emoji: '🤘',
    dates: ["TBA"],
    rawDate: new Date('2027-06-01'),
    time: 'TBA',
    venue: 'TBA',
    city: 'Jakarta',
    promotor: 'TBA',
    ticketPlatform: 'TBA',
    ticketUrl: 'https://metallica.com',
    priceRange: 'Belum diumumkan',
    priceMin: 0, priceMax: 0,
    ticketCategories: [{ name: 'Semua kategori', price: 'TBA' }],
    confirmStatus: 'rumor', hot: true,
    rumorDetail: 'Rumor Metallica ke Jakarta beredar di komunitas metal Indonesia. Belum ada konfirmasi resmi dari manajemen atau promotor lokal.',
    description: 'Metallica dirumorkan akan mampir ke Indonesia dalam tur Asia mendatang. Belum ada konfirmasi resmi.',
    sources: ["kapanlagi.com"],
  },

  {
    id: 'bad-bunny-jakarta-rumor',
    artist: 'Bad Bunny',
    tour: 'TBA',
    genre: 'pop', emoji: '🐰',
    dates: ["TBA"],
    rawDate: new Date('2027-05-01'),
    time: 'TBA',
    venue: 'TBA',
    city: 'Jakarta',
    promotor: 'TBA',
    ticketPlatform: 'TBA',
    ticketUrl: 'https://badbunnypr.com',
    priceRange: 'Belum diumumkan',
    priceMin: 0, priceMax: 0,
    ticketCategories: [{ name: 'Semua kategori', price: 'TBA' }],
    confirmStatus: 'rumor', hot: false,
    rumorDetail: 'Bad Bunny masuk radar tur Asia namun belum dikonfirmasi resmi untuk Indonesia.',
    description: 'Bad Bunny dirumorkan akan memperluas tur globalnya ke Asia termasuk Indonesia. Belum ada konfirmasi resmi.',
    sources: ["kapanlagi.com"],
  },

  {
    id: 'westlife-jakarta-2027',
    artist: 'Westlife',
    tour: 'Westlife Live in Jakarta 2027',
    genre: 'pop', emoji: '🎤',
    dates: ["23 Januari 2027"],
    rawDate: new Date('2027-01-23'),
    time: 'TBA',
    venue: 'Stadion Utama Gelora Bung Karno (GBK)',
    city: 'Senayan, Jakarta Pusat',
    promotor: 'Belum diumumkan',
    ticketPlatform: 'TBA',
    ticketUrl: 'https://www.loket.com/event?keyword=Westlife+Jakarta',
    priceRange: 'Belum diumumkan',
    priceMin: 0, priceMax: 0,
    ticketCategories: [{ name: 'Semua kategori', price: 'Belum diumumkan' }],
    confirmStatus: 'confirmed', hot: true,
    description: 'Westlife (Shane Filan, Mark Feehily, Kian Egan, Nicky Byrne) tampil di GBK Jakarta pada 23 Januari 2027. Boyband legendaris asal Irlandia terkenal dengan Swear It Again, Flying Without Wings, dan You Raise Me Up.',
    sources: ["kapanlagi.com"],
  },

  {
    id: 'perses-jakarta-2026',
    artist: 'Perses (Thailand)',
    tour: 'Perses Live in Jakarta 2026',
    genre: 'pop', emoji: '🇹🇭',
    dates: ["13 Juni 2026"],
    rawDate: new Date('2026-06-13'),
    time: 'TBA',
    venue: 'Balai Sarbini',
    city: 'Semanggi, Jakarta Selatan',
    promotor: 'Belum diumumkan',
    ticketPlatform: 'TBA',
    ticketUrl: 'https://www.loket.com/event?keyword=Perses+Jakarta',
    priceRange: 'Belum diumumkan',
    priceMin: 0, priceMax: 0,
    ticketCategories: [{ name: 'Semua kategori', price: 'Belum diumumkan' }],
    confirmStatus: 'past', hot: false,
    description: 'Perses, band rock asal Thailand, tampil di Balai Sarbini Jakarta pada 13 Juni 2026.',
    sources: ["kapanlagi.com"],
  },

  {
    id: 'jaehyun-jakarta-2026',
    artist: 'Jaehyun (NCT)',
    tour: 'Jaehyun Fan Concert in Jakarta 2026',
    genre: 'kpop', emoji: '💙',
    dates: ["20 Juni 2026"],
    rawDate: new Date('2026-06-20'),
    time: 'TBA',
    venue: 'TBA',
    city: 'Jakarta',
    promotor: 'Belum diumumkan',
    ticketPlatform: 'TBA',
    ticketUrl: 'https://www.loket.com/event?keyword=Jaehyun+Jakarta',
    priceRange: 'Belum diumumkan',
    priceMin: 0, priceMax: 0,
    ticketCategories: [{ name: 'Semua kategori', price: 'Belum diumumkan' }],
    confirmStatus: 'past', hot: false,
    description: 'Jaehyun (NCT) menggelar fan concert di Jakarta pada 20 Juni 2026. Detail venue dan tiket akan diumumkan segera.',
    sources: ["kapanlagi.com"],
  },

  // ── KONSER BARU — crawling Juni 2026 ──

  {
    id: 'nct-wish-jakarta-2026',
    artist: 'NCT WISH',
    tour: 'NCT WISH Solo Concert in Jakarta 2026',
    genre: 'kpop', emoji: '🌟',
    dates: ["11 April 2026"],
    rawDate: new Date('2026-04-11'),
    time: 'TBA',
    venue: 'ICE BSD City',
    city: 'BSD City, Tangerang Selatan',
    promotor: 'Belum diumumkan',
    ticketPlatform: 'TBA',
    ticketUrl: 'https://www.loket.com/event?keyword=NCT+WISH+Jakarta',
    priceRange: 'Belum diumumkan',
    priceMin: 0, priceMax: 0,
    ticketCategories: [{ name: 'Semua kategori', price: 'Belum diumumkan' }],
    confirmStatus: 'past', hot: true,
    description: 'NCT WISH menggelar konser solo perdana mereka di Jakarta pada 11 April 2026 di ICE BSD City. NCT WISH adalah sub-unit terbaru dari NCT yang debut pada 2024.',
    sources: ["kapanlagi.com"],
  },

  {
    id: 'deep-purple-jakarta-2026',
    artist: 'Deep Purple & Slank',
    tour: 'Deep Purple Live in Jakarta 2026',
    genre: 'rock', emoji: '🎸',
    dates: ["18 April 2026"],
    rawDate: new Date('2026-04-18'),
    time: 'TBA',
    venue: 'TBA',
    city: 'Jakarta',
    promotor: 'Belum diumumkan',
    ticketPlatform: 'TBA',
    ticketUrl: 'https://www.loket.com/event?keyword=Deep+Purple+Jakarta',
    priceRange: 'Belum diumumkan',
    priceMin: 0, priceMax: 0,
    ticketCategories: [{ name: 'Semua kategori', price: 'Belum diumumkan' }],
    confirmStatus: 'past', hot: true,
    description: 'Legenda rock Deep Purple tampil di Jakarta bersama Slank pada 18 April 2026. Kolaborasi epik antara band rock ikonik dari Inggris dengan band rock legendaris Indonesia.',
    sources: ["kapanlagi.com"],
  },

  {
    id: 'monsta-x-jakarta-2026',
    artist: 'MONSTA X',
    tour: 'MONSTA X Asia Tour 2026',
    genre: 'kpop', emoji: '👊',
    dates: ["18 April 2026"],
    rawDate: new Date('2026-04-18'),
    time: 'TBA',
    venue: 'TBA',
    city: 'Jakarta',
    promotor: 'Belum diumumkan',
    ticketPlatform: 'TBA',
    ticketUrl: 'https://www.loket.com/event?keyword=Monsta+X+Jakarta',
    priceRange: 'Belum diumumkan',
    priceMin: 0, priceMax: 0,
    ticketCategories: [{ name: 'Semua kategori', price: 'Belum diumumkan' }],
    confirmStatus: 'past', hot: false,
    description: 'MONSTA X menggelar konser Asia Tour 2026 di Jakarta pada 18 April 2026. Boy group K-Pop asal Korea Selatan yang terkenal dengan energi perform yang luar biasa.',
    sources: ["kapanlagi.com"],
  },

  {
    id: 'treasure-jakarta-2026',
    artist: 'TREASURE',
    tour: 'TREASURE Asia Tour 2026',
    genre: 'kpop', emoji: '💎',
    dates: ["25 April 2026", "26 April 2026"],
    rawDate: new Date('2026-04-25'),
    time: 'TBA',
    venue: 'TBA',
    city: 'Jakarta',
    promotor: 'Belum diumumkan',
    ticketPlatform: 'TBA',
    ticketUrl: 'https://www.loket.com/event?keyword=TREASURE+Jakarta',
    priceRange: 'Belum diumumkan',
    priceMin: 0, priceMax: 0,
    ticketCategories: [{ name: 'Semua kategori', price: 'Belum diumumkan' }],
    confirmStatus: 'past', hot: false,
    description: 'TREASURE tampil 2 malam berturut-turut di Jakarta pada 25–26 April 2026 sebagai bagian dari Asia Tour mereka. Boy group YG Entertainment yang dikenal dengan lagu Boy dan Bona Bona.',
    sources: ["kapanlagi.com"],
  },

  {
    id: 'hammersonic-2026',
    artist: 'Hammersonic Festival 2026',
    tour: 'Hammersonic Metal & Rock Festival',
    genre: 'rock', emoji: '🤘',
    dates: ["2 Mei 2026", "3 Mei 2026"],
    rawDate: new Date('2026-05-02'),
    time: 'TBA',
    venue: 'Pantai Carnaval Ancol',
    city: 'Ancol, Jakarta Utara',
    promotor: 'Hammersonic',
    ticketPlatform: 'Loket.com',
    ticketUrl: 'https://loket.com',
    priceRange: 'Belum diumumkan',
    priceMin: 0, priceMax: 0,
    ticketCategories: [{ name: '1-Day Pass', price: 'Belum diumumkan' }, { name: '2-Day Pass', price: 'Belum diumumkan' }],
    lineup: ['My Chemical Romance', 'dan artis lainnya'],
    confirmStatus: 'past', hot: true,
    description: 'Festival metal dan rock terbesar di Asia Tenggara — Hammersonic 2026 hadir selama 2 hari di Pantai Carnaval Ancol dengan My Chemical Romance sebagai headliner.',
    sources: ["kapanlagi.com", "hammersonic.com"],
  },

  {
    id: 'one-ok-rock-jakarta-2026',
    artist: 'ONE OK ROCK',
    tour: 'ONE OK ROCK Asia Tour 2026',
    genre: 'rock', emoji: '🎵',
    dates: ["16 Mei 2026"],
    rawDate: new Date('2026-05-16'),
    time: 'TBA',
    venue: 'TBA',
    city: 'Jakarta',
    promotor: 'Belum diumumkan',
    ticketPlatform: 'TBA',
    ticketUrl: 'https://www.loket.com/event?keyword=ONE+OK+ROCK+Jakarta',
    priceRange: 'Belum diumumkan',
    priceMin: 0, priceMax: 0,
    ticketCategories: [{ name: 'Semua kategori', price: 'Belum diumumkan' }],
    confirmStatus: 'past', hot: true,
    description: 'ONE OK ROCK kembali ke Jakarta dalam Asia Tour 2026 pada 16 Mei 2026. Band rock Jepang yang terkenal dengan lagu Wherever You Are, Taking Off, dan Never Let Me Go.',
    sources: ["kapanlagi.com"],
  },

  {
    id: 'taylor-swift-jakarta-rumor',
    artist: 'Taylor Swift',
    tour: 'New Tour (TBA)',
    genre: 'pop', emoji: '✨',
    dates: ["TBA – Belum ada indikasi jelas"],
    rawDate: new Date('2027-06-01'),
    time: 'TBA',
    venue: 'TBA',
    city: 'Jakarta',
    promotor: 'TBA',
    ticketPlatform: 'TBA',
    ticketUrl: 'https://taylorswift.com',
    priceRange: 'Belum diumumkan',
    priceMin: 0, priceMax: 0,
    ticketCategories: [
      { name: 'Semua kategori', price: 'TBA' },
    ],
    confirmStatus: 'rumor', hot: true,
    rumorDetail: 'Eras Tour tidak mampir ke Indonesia. Taylor Swift belum umumkan tur baru 2026/2027. Rumor murni harapan fans, belum ada konfirmasi resmi apapun.',
    description: 'Rumor Taylor Swift ke Jakarta selalu muncul tiap tahun. Pemerintah Indonesia bahkan pernah aktif mengupayakannya. Sampai kini tidak ada konfirmasi resmi.',
    sources: ["stylecaster.com", "jakartaglobe.id"],
  },
  {
    id: 'maroon-5-jakarta-2027',
    artist: 'Maroon 5',
    tour: 'Love Is Like Tour — Asia 2027',
    genre: 'pop', emoji: '🎤',
    dates: ["5 Februari 2027"],
    rawDate: new Date('2027-02-05'),
    time: 'TBA',
    venue: 'TBA (Belum diumumkan)',
    city: 'Jakarta',
    promotor: 'Live Nation Asia',
    ticketPlatform: 'TBA',
    ticketUrl: 'https://www.list-concert-tour.web.id',
    priceRange: 'Belum diumumkan',
    priceMin: 0, priceMax: 0,
    ticketCategories: [
      { name: 'Semua kategori', price: 'TBA — Menunggu pengumuman' },
    ],
    confirmStatus: 'confirmed', hot: true,
    description: 'Maroon 5 kembali ke Jakarta sebagai bagian dari Love Is Like Tour Asia 2027. Tur dimulai di Kaohsiung (24 Jan), Seoul (27 Jan), Tokyo (30-31 Jan, 2 Feb), Jakarta (5 Feb), Manila (7 Feb), Bangkok (9 Feb), dan ditutup di Singapura (12 Feb). Maroon 5 sebelumnya tampil di Jakarta pada 2011, 2012, dan terakhir 1 Februari 2025 di JIS.',
    sources: ["herald.id", "Live Nation Asia (Instagram)"],
  },
  {
    id: 'lee-hi-jakarta-2026',
    artist: 'Lee Hi',
    tour: '808 HI Recordings World Tour 2026',
    genre: 'kpop', emoji: '🎵',
    dates: ["9 Agustus 2026"],
    rawDate: new Date('2026-08-09'),
    time: 'TBA',
    venue: 'Bengkel Space',
    city: 'Senayan, Jakarta Selatan',
    promotor: 'The Great Indonesia Experiment / Row One Asia',
    ticketPlatform: 'Row One Asia',
    ticketUrl: 'https://www.rowone.asia/26id-leehi',
    priceRange: 'Rp 1.300.000 – Rp 5.000.000',
    priceMin: 1300000, priceMax: 5000000,
    ticketCategories: [
      { name: 'Semua kategori', price: 'Rp 1.300.000 – Rp 5.000.000' },
    ],
    confirmStatus: 'past', hot: false,
    description: 'Lee Hi menggelar konser bertajuk 808 HI Recordings World Tour 2026 di Jakarta, dipromotori oleh The Great Indonesia Experiment dan Row One Asia.',
    sources: ["inilah.com", "rowone.asia"],
  },
  {
    id: 'ikon-jakarta-2026',
    artist: 'iKON',
    tour: "iKON 'FOUREVER' World Tour 2026",
    genre: 'kpop', emoji: '🔥',
    dates: ["21 Agustus 2026"],
    rawDate: new Date('2026-08-21'),
    time: 'TBA',
    venue: 'Istora Senayan',
    city: 'Senayan, Jakarta',
    promotor: 'TBA',
    ticketPlatform: 'TBA',
    ticketUrl: 'https://www.list-concert-tour.web.id',
    priceRange: 'TBA',
    priceMin: 0, priceMax: 0,
    ticketCategories: [
      { name: 'Semua kategori', price: 'TBA' },
    ],
    confirmStatus: 'confirmed', hot: false,
    description: "iKON menggelar konser 'FOUREVER' World Tour 2026 di Istora Senayan Jakarta.",
    sources: ["idntimes.com"],
  },
  {
    id: 'jannabi-jakarta-2026',
    artist: 'JANNABI',
    tour: 'JANNABI 1st Asia Tour: Sweat & Stardust',
    genre: 'indie', emoji: '🌟',
    dates: ["23 Agustus 2026"],
    rawDate: new Date('2026-08-23'),
    time: 'TBA',
    venue: 'JIExpo Convention Center',
    city: 'Jakarta Pusat',
    promotor: 'Flabbergast Production',
    ticketPlatform: 'TBA',
    ticketUrl: 'https://www.list-concert-tour.web.id',
    priceRange: 'TBA',
    priceMin: 0, priceMax: 0,
    ticketCategories: [
      { name: 'Semua kategori', price: 'TBA' },
    ],
    confirmStatus: 'confirmed', hot: false,
    description: 'JANNABI menggelar tur Asia perdana bertajuk Sweat & Stardust di Jakarta. Band indie Korea Selatan ini dikenal lewat hits seperti A Thought on an Autumn Night.',
    sources: ["idntimes.com", "x.com/flabbergastProd"],
  },
  {
    id: 'park-ji-hoon-jakarta-2026',
    artist: 'Park Ji Hoon',
    tour: "Park Ji Hoon Fan Concert Asia Tour [RE:FLECT]",
    genre: 'kpop', emoji: '💫',
    dates: ["29 Agustus 2026"],
    rawDate: new Date('2026-08-29'),
    time: 'TBA',
    venue: 'SPIKE AIR DOME - PIK 2',
    city: 'PIK 2, Jakarta',
    promotor: 'TBA',
    ticketPlatform: 'TBA',
    ticketUrl: 'https://www.list-concert-tour.web.id',
    priceRange: 'TBA',
    priceMin: 0, priceMax: 0,
    ticketCategories: [
      { name: 'Semua kategori', price: 'TBA' },
    ],
    confirmStatus: 'confirmed', hot: false,
    description: 'Park Ji Hoon menggelar fan concert Asia Tour RE:FLECT di SPIKE AIR DOME PIK 2.',
    sources: ["idntimes.com"],
  },
  {
    id: 'u-know-jakarta-2026',
    artist: 'U-KNOW (TVXQ)',
    tour: 'U-KNOW PROJECT 26 : SCENE#1',
    genre: 'kpop', emoji: '🎤',
    dates: ["12 September 2026"],
    rawDate: new Date('2026-09-12'),
    time: 'TBA',
    venue: 'Tennis Indoor Senayan',
    city: 'Senayan, Jakarta',
    promotor: 'TBA',
    ticketPlatform: 'TBA',
    ticketUrl: 'https://www.list-concert-tour.web.id',
    priceRange: 'TBA',
    priceMin: 0, priceMax: 0,
    ticketCategories: [
      { name: 'Semua kategori', price: 'TBA' },
    ],
    confirmStatus: 'confirmed', hot: false,
    description: 'U-KNOW dari TVXQ menggelar solo project bertajuk PROJECT 26 : SCENE#1 di Tennis Indoor Senayan.',
    sources: ["idntimes.com"],
  },
  {
    id: 'mamamoo-jakarta-2026',
    artist: 'MAMAMOO',
    tour: 'MAMAMOO 2026 World Tour [4WARD]',
    genre: 'kpop', emoji: '🌈',
    dates: ["19 September 2026"],
    rawDate: new Date('2026-09-19'),
    time: 'TBA',
    venue: 'NICE PIK 2',
    city: 'PIK 2, Jakarta',
    promotor: 'TBA',
    ticketPlatform: 'TBA',
    ticketUrl: 'https://www.list-concert-tour.web.id',
    priceRange: 'TBA',
    priceMin: 0, priceMax: 0,
    ticketCategories: [
      { name: 'Semua kategori', price: 'TBA' },
    ],
    confirmStatus: 'confirmed', hot: false,
    description: 'MAMAMOO menggelar world tour 4WARD di NICE PIK 2 Jakarta. Grup vokal KPop generasi ketiga ini dikenal dengan kemampuan vokal kuat dan panggung energik.',
    sources: ["idntimes.com"],
  },
  {
    id: 'tiffany-young-jakarta-2026',
    artist: 'Tiffany Young',
    tour: 'Edge of Calm Tour',
    genre: 'kpop', emoji: '💎',
    dates: ["19 September 2026"],
    rawDate: new Date('2026-09-19'),
    time: 'TBA',
    venue: 'JIEXPO Theatre',
    city: 'Jakarta Pusat',
    promotor: 'TBA',
    ticketPlatform: 'TBA',
    ticketUrl: 'https://www.list-concert-tour.web.id',
    priceRange: 'TBA',
    priceMin: 0, priceMax: 0,
    ticketCategories: [
      { name: 'Semua kategori', price: 'TBA' },
    ],
    confirmStatus: 'confirmed', hot: false,
    description: 'Tiffany Young (ex-SNSD/Girls Generation) menggelar konser solo Edge of Calm Tour di JIEXPO Theatre Jakarta.',
    sources: ["idntimes.com"],
  },
  {
    id: 'nct-127-jakarta-2026',
    artist: 'NCT 127',
    tour: "NCT 127 5th Tour 'NEO CITY : THE REDLINE'",
    genre: 'kpop', emoji: '🔴',
    dates: ["3 Oktober 2026"],
    rawDate: new Date('2026-10-03'),
    time: 'TBA',
    venue: 'Indonesia Arena',
    city: 'GBK Senayan, Jakarta',
    promotor: 'TBA',
    ticketPlatform: 'TBA',
    ticketUrl: 'https://www.list-concert-tour.web.id',
    priceRange: 'TBA',
    priceMin: 0, priceMax: 0,
    ticketCategories: [
      { name: 'Semua kategori', price: 'TBA' },
    ],
    confirmStatus: 'confirmed', hot: true,
    description: 'NCT 127 kembali ke Jakarta dengan tur ke-5 NEO CITY: THE REDLINE di Indonesia Arena GBK.',
    sources: ["idntimes.com"],
  },
  {
    id: 'the-rose-jakarta-2026',
    artist: 'The Rose',
    tour: 'The Rose ROSETOPIA World Tour',
    genre: 'kpop', emoji: '🌹',
    dates: ["23 Oktober 2026"],
    rawDate: new Date('2026-10-23'),
    time: 'TBA',
    venue: 'The Kasablanka',
    city: 'Jakarta Selatan',
    promotor: 'TBA',
    ticketPlatform: 'TBA',
    ticketUrl: 'https://www.list-concert-tour.web.id',
    priceRange: 'TBA',
    priceMin: 0, priceMax: 0,
    ticketCategories: [
      { name: 'Semua kategori', price: 'TBA' },
    ],
    confirmStatus: 'confirmed', hot: false,
    description: 'The Rose menggelar ROSETOPIA World Tour di The Kasablanka Jakarta. Band indie rock Korea Selatan yang populer lewat lagu She Is In The Rain.',
    sources: ["idntimes.com"],
  },
  {
    id: 'lany-jakarta-2026',
    artist: 'LANY',
    tour: 'LANY: soft World Tour',
    genre: 'pop', emoji: '🎶',
    dates: ["29 Oktober 2026", "30 Oktober 2026"],
    rawDate: new Date('2026-10-29'),
    time: 'TBA',
    venue: 'Indonesia Arena',
    city: 'GBK Senayan, Jakarta',
    promotor: 'TEM Presents',
    ticketPlatform: 'Tiket.com',
    ticketUrl: 'https://thisislany.com/pages/tour',
    priceRange: 'Rp 900.000 – Rp 7.000.000',
    priceMin: 900000, priceMax: 7000000,
    ticketCategories: [
      { name: 'Semua kategori', price: 'Rp 900.000 – Rp 7.000.000' },
    ],
    confirmStatus: 'confirmed', hot: true,
    description: 'LANY kembali ke Jakarta untuk soft World Tour 2026 selama 2 malam di Indonesia Arena. Tur ini mencakup 45 kota di seluruh dunia.',
    sources: ["inilah.com", "idntimes.com"],
  },
  {
    id: 'simple-plan-jakarta-2026',
    artist: 'Simple Plan',
    tour: 'The Bigger Than You Think! Tour',
    genre: 'rock', emoji: '🎸',
    dates: ["27 November 2026"],
    rawDate: new Date('2026-11-27'),
    time: 'TBA',
    venue: 'Tennis Indoor Senayan',
    city: 'Senayan, Jakarta',
    promotor: 'TBA',
    ticketPlatform: 'TBA',
    ticketUrl: 'https://www.list-concert-tour.web.id',
    priceRange: 'TBA',
    priceMin: 0, priceMax: 0,
    ticketCategories: [
      { name: 'Semua kategori', price: 'TBA' },
    ],
    confirmStatus: 'confirmed', hot: false,
    description: 'Simple Plan menggelar The Bigger Than You Think! Tour di Tennis Indoor Senayan Jakarta. Band pop punk Kanada ini dikenal lewat hits Welcome to My Life dan Perfect.',
    sources: ["idntimes.com"],
  },
  {
    id: 'boynextdoor-jakarta-2026',
    artist: 'BOYNEXTDOOR',
    tour: "BOYNEXTDOOR TOUR 'KNOCK ON Vol.2'",
    genre: 'kpop', emoji: '🚪',
    dates: ["5 Desember 2026"],
    rawDate: new Date('2026-12-05'),
    time: 'TBA',
    venue: 'ICE BSD City Hall 5-6',
    city: 'Tangerang',
    promotor: 'TBA',
    ticketPlatform: 'Tiket.com',
    ticketUrl: 'https://bndinjakarta.com/',
    priceRange: 'Rp 2.100.000 – Rp 3.900.000',
    priceMin: 2100000, priceMax: 3900000,
    ticketCategories: [
      { name: 'Semua kategori', price: 'Rp 2.100.000 – Rp 3.900.000' },
    ],
    confirmStatus: 'confirmed', hot: false,
    description: "BOYNEXTDOOR menggelar tur dunia KNOCK ON Vol.2 di ICE BSD Hall 5-6 Tangerang. Sebelum tur, mereka merilis album studio pertama 'HOME'.",
    sources: ["inilah.com", "bndinjakarta.com"],
  },
  {
    id: 'why-cant-we-jakarta-2026',
    artist: "Why Can't We?",
    tour: "Why Can't We? Asia Tour 2026",
    genre: 'pop', emoji: '🎤',
    dates: ["29 November 2026"],
    rawDate: new Date('2026-11-29'),
    time: '20.00 WIB',
    venue: 'ATP Live House Music Hall',
    city: 'Jakarta Selatan',
    promotor: 'TBA',
    ticketPlatform: 'Megatix',
    ticketUrl: 'https://www.list-concert-tour.web.id',
    priceRange: 'Rp 798.000 – Rp 3.000.000',
    priceMin: 798000, priceMax: 3000000,
    ticketCategories: [
      { name: 'VIP Package (VIP Standing, Meet & Greet, Priority Entry, Early Merch Access)', price: 'Rp 3.000.000' },
      { name: 'CAT 1', price: 'Rp 1.950.000' },
      { name: 'CAT 2', price: 'Rp 1.500.000' },
      { name: 'CAT 3', price: 'Rp 798.000' },
    ],
    confirmStatus: 'confirmed', hot: false,
    description: "Jonah Marais, Jack Avery, dan Zach Herron, tiga mantan personel Why Don't We, tampil kembali sebagai Why Can't We? di Jakarta. Selain lagu-lagu Why Don't We, mereka membawakan karya solo masing-masing.",
    sources: ["idntimes.com"],
  },
  {
    id: 'tori-kelly-jakarta-2027',
    artist: 'Tori Kelly',
    tour: 'God Must Really Love Me Tour',
    genre: 'pop', emoji: '🎶',
    dates: ["29 Mei 2027"],
    rawDate: new Date('2027-05-29'),
    time: 'TBA',
    venue: 'TBA',
    city: 'Jakarta',
    promotor: 'TBA',
    ticketPlatform: 'TBA',
    ticketUrl: 'https://www.list-concert-tour.web.id',
    priceRange: 'TBA',
    priceMin: 0, priceMax: 0,
    ticketCategories: [
      { name: 'Semua kategori', price: 'TBA' },
    ],
    confirmStatus: 'confirmed', hot: false,
    description: "Penyanyi peraih Grammy Tori Kelly mengumumkan tur Asia God Must Really Love Me dengan singgah di Jakarta pada 29 Mei 2027. Venue, kategori tiket, dan jadwal penjualan menunggu pengumuman promotor.",
    sources: ["rri.co.id"],
  },
  {
    id: 'doh-kyung-soo-jakarta-2026',
    artist: 'Doh Kyung-soo (D.O. EXO)',
    tour: '2026-2027 DOH KYUNG SOO CONCERT TOUR [DAY OFF]',
    genre: 'kpop', emoji: '🎤',
    dates: ["21 November 2026", "22 November 2026"],
    rawDate: new Date('2026-11-21'),
    time: 'TBA',
    venue: 'Istora Senayan',
    city: 'Senayan, Jakarta',
    promotor: 'TBA',
    ticketPlatform: 'TBA',
    ticketUrl: 'https://www.list-concert-tour.web.id',
    priceRange: 'TBA',
    priceMin: 0, priceMax: 0,
    ticketCategories: [
      { name: 'Semua kategori', price: 'TBA' },
    ],
    confirmStatus: 'confirmed', hot: false,
    description: 'Doh Kyung-soo (D.O. EXO) membawa tur konser DAY OFF ke Jakarta selama 2 hari. Tur 10 kota ini dimulai di Seoul dan berlanjut ke Macau, Bangkok, Jakarta, Kaohsiung, Singapura, Hong Kong, Manila, Tokyo, dan Taipei.',
    sources: ["allkpop.com", "asianews.network"],
  },
  {
    id: 'joyland-sessions-jakarta-2026',
    artist: 'Joyland Sessions 2026',
    tour: 'Joyland Sessions 2026',
    genre: 'indie', emoji: '🌿',
    dates: ["28 November 2026", "29 November 2026"],
    rawDate: new Date('2026-11-28'),
    time: 'TBA',
    venue: 'GBK City Park',
    city: 'Senayan, Jakarta',
    promotor: 'Joyland',
    ticketPlatform: 'TBA',
    ticketUrl: 'https://www.list-concert-tour.web.id',
    priceRange: 'TBA',
    priceMin: 0, priceMax: 0,
    ticketCategories: [
      { name: 'Semua kategori', price: 'TBA' },
    ],
    confirmStatus: 'confirmed', hot: false,
    description: 'Festival musik dan budaya dua hari dengan Caribou, Slowdive, Ichiko Aoba, DOMi & JD BECK, Fazerdaze, serta Efek Rumah Kaca, Float, Mondo Gascaro, dan musisi lokal lainnya.',
    sources: ["routenote.com", "voi.id"],
  },
  {
    id: 'dwp-jakarta-2026',
    artist: 'Djakarta Warehouse Project 2026 (DWP26)',
    tour: 'DWP 2026',
    genre: 'indie', emoji: '🎧',
    dates: ["11 Desember 2026", "12 Desember 2026", "13 Desember 2026"],
    rawDate: new Date('2026-12-11'),
    time: 'TBA',
    venue: 'JIExpo Kemayoran',
    city: 'Jakarta Pusat',
    promotor: 'Ismaya Live',
    ticketPlatform: 'dwpfest.com',
    ticketUrl: 'https://dwpfest.com',
    priceRange: 'TBA',
    priceMin: 0, priceMax: 0,
    ticketCategories: [
      { name: 'Semua kategori', price: 'TBA' },
    ],
    confirmStatus: 'confirmed', hot: false,
    description: 'Festival musik elektronik tiga hari dengan Axwell B2B Sebastian Ingrosso, ARTBAT B2B R3HAB, Afrojack, Alok, Dimitri Vegas, Cosmic Gate, dan lainnya. Kembali ke Jakarta setelah edisi 2025 di Bali.',
    sources: ["voi.id", "edmhousenetwork.com"],
  },
  {
    id: 'the-script-jakarta-2027',
    artist: 'The Script',
    tour: 'Man in the Arena Tour 2027',
    genre: 'pop', emoji: '🏟️',
    dates: ["3 April 2027"],
    rawDate: new Date('2027-04-03'),
    time: 'TBA',
    venue: 'Indonesia Arena, GBK',
    city: 'Senayan, Jakarta Pusat',
    promotor: 'Color Asia Live',
    ticketPlatform: 'TipTip.id & thescriptjkt.com',
    ticketUrl: 'https://thescriptjkt.com',
    priceRange: 'TBA',
    priceMin: 0, priceMax: 0,
    ticketCategories: [
      { name: 'Semua kategori', price: 'TBA' },
    ],
    confirmStatus: 'confirmed', hot: false,
    description: 'The Script kembali ke Jakarta lewat Man in the Arena Tour 2027, dengan The Calling sebagai tamu spesial. Tiket dijual eksklusif via TipTip.id dan thescriptjkt.com.',
    sources: ["thescriptjkt.com", "bandwagon.asia"],
  },
  {
    id: 'bigbang-jakarta-2027',
    artist: 'BIGBANG',
    tour: 'BIGBANG 2026-2027 WORLD TOUR [XX : COSMOS]',
    genre: 'kpop', emoji: '👑',
    dates: ["16 Januari 2027"],
    rawDate: new Date('2027-01-16'),
    time: '19.00 WIB',
    venue: 'Jakarta International Stadium (JIS)',
    city: 'Jakarta Utara',
    promotor: 'TBA',
    ticketPlatform: 'Loket',
    ticketUrl: 'https://www.list-concert-tour.web.id',
    priceRange: 'TBA',
    priceMin: 0, priceMax: 0,
    ticketCategories: [
      { name: 'Semua kategori', price: 'TBA' },
    ],
    confirmStatus: 'confirmed', hot: true,
    description: 'G-Dragon, Taeyang, dan Daesung kembali ke Jakarta lewat tur stadion XX : COSMOS untuk merayakan 20 tahun BIGBANG. Ini tur pertama mereka bertiga dalam sembilan tahun.',
    sources: ["voi.id", "theasianaffairs.com", "bandwagon.asia"],
  },
  {
    id: 'boyz-ii-men-dewa-19-jakarta-2026',
    artist: 'Boyz II Men & Dewa 19',
    tour: 'Boyz II Men x Dewa 19 Live in Jakarta',
    genre: 'pop', emoji: '🎶',
    dates: ["9 Desember 2026"],
    rawDate: new Date('2026-12-09'),
    time: 'TBA',
    venue: 'Indonesia Arena, GBK',
    city: 'Senayan, Jakarta Pusat',
    promotor: 'TBA',
    ticketPlatform: 'TBA',
    ticketUrl: 'https://www.list-concert-tour.web.id',
    priceRange: 'TBA',
    priceMin: 0, priceMax: 0,
    ticketCategories: [
      { name: 'Semua kategori', price: 'TBA' },
    ],
    confirmStatus: 'confirmed', hot: false,
    description: 'Grup R&B Amerika Boyz II Men tampil bersama band pop-rock Dewa 19 (Ari Lasso dan Virzha) di Indonesia Arena.',
    sources: ["seasia.co", "bandsintown.com"],
  },
  {
    id: 'dimash-qudaibergen-jakarta-2026',
    artist: 'Dimash Qudaibergen',
    tour: 'DIMASH QUDAIBERGEN: DiMENSIONS World Tour',
    genre: 'pop', emoji: '🎼',
    dates: ["12 Desember 2026"],
    rawDate: new Date('2026-12-12'),
    time: '19.00 WIB',
    venue: 'Sentul International Convention Center (SICC)',
    city: 'Bogor',
    promotor: 'Folago',
    ticketPlatform: 'Folago Privé',
    ticketUrl: 'https://www.folagoprive.com',
    priceRange: 'TBA',
    priceMin: 0, priceMax: 0,
    ticketCategories: [
      { name: 'Semua kategori', price: 'TBA' },
    ],
    confirmStatus: 'confirmed', hot: false,
    description: 'Penyanyi Kazakhstan dengan rentang vokal lebih dari enam oktaf menggelar konser pertamanya di Indonesia lewat DiMENSIONS World Tour.',
    sources: ["voi.id", "folagoprive.com"],
  },
  {
    id: 'lalala-fest-jakarta-2027',
    artist: 'LaLaLa Festival Jakarta 2027',
    tour: 'LaLaLa Festival 2027',
    genre: 'indie', emoji: '🌴',
    dates: ["17 Januari 2027"],
    rawDate: new Date('2027-01-17'),
    time: 'TBA',
    venue: 'ICE BSD City',
    city: 'Tangerang',
    promotor: 'LaLaLa',
    ticketPlatform: 'lalalafest.com',
    ticketUrl: 'https://lalalafest.com/jakarta',
    priceRange: 'TBA',
    priceMin: 0, priceMax: 0,
    ticketCategories: [
      { name: 'Semua kategori', price: 'TBA' },
    ],
    confirmStatus: 'confirmed', hot: false,
    description: 'Festival musik satu hari dengan Olivia Dean, Jungle, St. Vincent, Caribou, Slowdive, dan DOMi & JD BECK. Jakarta adalah satu dari tiga kota LaLaLa bersama Bangkok dan Manila.',
    sources: ["lalalafest.com", "jambase.com"],
  },
  {
    id: 'm2m-jakarta-2027',
    artist: 'M2M',
    tour: 'M2M TWO Tour 2027',
    genre: 'pop', emoji: '💿',
    dates: ["10 April 2027"],
    rawDate: new Date('2027-04-10'),
    time: 'TBA',
    venue: 'Tennis Indoor Senayan',
    city: 'Senayan, Jakarta',
    promotor: 'TBA',
    ticketPlatform: 'TBA',
    ticketUrl: 'https://www.list-concert-tour.web.id',
    priceRange: 'TBA',
    priceMin: 0, priceMax: 0,
    ticketCategories: [
      { name: 'Semua kategori', price: 'TBA' },
    ],
    confirmStatus: 'confirmed', hot: false,
    description: "Duo pop Norwegia Marit Larsen dan Marion Raven membawakan Don't Say You Love Me, Mirror Mirror, dan Pretty Boy dalam TWO Tour 2027 di Asia Tenggara.",
    sources: ["bandwagon.asia", "bandsintown.com"],
  },
  {
    id: 'lolo-jakarta-2026',
    artist: 'LØLØ',
    tour: 'LØLØ Live in Jakarta',
    genre: 'pop', emoji: '🎤',
    dates: ["28 November 2026"],
    rawDate: new Date('2026-11-28'),
    time: 'TBA',
    venue: 'Tennis Indoor Senayan',
    city: 'Senayan, Jakarta',
    promotor: 'TBA',
    ticketPlatform: 'TBA',
    ticketUrl: 'https://www.list-concert-tour.web.id',
    priceRange: 'TBA',
    priceMin: 0, priceMax: 0,
    ticketCategories: [
      { name: 'Semua kategori', price: 'TBA' },
    ],
    confirmStatus: 'confirmed', hot: false,
    description: 'LØLØ, penyanyi-penulis lagu asal Amerika, tampil di Tennis Indoor Senayan. Tanggal 27 atau 28 November, cek pengumuman promotor.',
    sources: ["bandsintown.com", "setlist.fm"],
  },
  {
    id: 'mitski-jakarta-2026',
    artist: 'Mitski',
    tour: "Nothing's About to Happen to Me Tour",
    genre: 'indie', emoji: '🌙',
    dates: ["18 Juli 2026"],
    rawDate: new Date('2026-07-18'),
    time: 'TBA',
    venue: 'Tennis Indoor Senayan',
    city: 'Senayan, Jakarta',
    promotor: 'Ismaya Live x AEG Presents Asia',
    ticketPlatform: 'Ismaya Live',
    ticketUrl: 'https://ismayalive.com/upcoming',
    priceRange: 'Mulai Rp 900.000',
    priceMin: 0, priceMax: 0,
    ticketCategories: [
      { name: 'Semua kategori', price: 'Mulai Rp 900.000' },
    ],
    confirmStatus: 'past', hot: false,
    description: 'Konser solo pertama Mitski di Jakarta, bagian dari tur Asia Tenggara bersama Bangkok, Manila, Kuala Lumpur, dan Singapura.',
    sources: ["bandwagon.asia", "voi.id", "indonesia.travel"],
  },
  {
    id: 'twilite-orchestra-beatles-queen-jakarta-2026',
    artist: 'Twilite Orchestra',
    tour: 'The Beatles & Queen',
    genre: 'pop', emoji: '🎻',
    dates: ["1 November 2026"],
    rawDate: new Date('2026-11-01'),
    time: '19.00 WIB',
    venue: 'Tennis Indoor Senayan',
    city: 'Senayan, Jakarta',
    promotor: 'TipTip.id',
    ticketPlatform: 'TipTip.id',
    ticketUrl: 'https://www.list-concert-tour.web.id',
    priceRange: 'TBA',
    priceMin: 0, priceMax: 0,
    ticketCategories: [
      { name: 'Semua kategori', price: 'TBA' },
    ],
    confirmStatus: 'past', hot: false,
    description: 'Twilite Orchestra membawakan lagu The Beatles dan Queen dalam format orkestra.',
    sources: ["voi.id"],
  },
  {
    id: 'andrea-bocelli-jakarta-2026',
    artist: 'Andrea Bocelli',
    tour: 'Romanza 30th Anniversary World Tour',
    genre: 'pop', emoji: '🎼',
    dates: ["3 November 2026"],
    rawDate: new Date('2026-11-03'),
    time: 'TBA',
    venue: 'Jakarta International Expo (JIExpo) Kemayoran',
    city: 'Jakarta Pusat',
    promotor: 'Shoemaker Live',
    ticketPlatform: 'TBA',
    ticketUrl: 'https://www.list-concert-tour.web.id',
    priceRange: 'TBA',
    priceMin: 0, priceMax: 0,
    ticketCategories: [
      { name: 'Semua kategori', price: 'TBA' },
    ],
    confirmStatus: 'past', hot: false,
    description: 'Tenor Andrea Bocelli merayakan 30 tahun album Romanza dengan dua konser di Indonesia: Candi Borobudur (31 Oktober) dan JIExpo Kemayoran (3 November). Satu-satunya konser solo Bocelli di Asia pada 2026.',
    sources: ["voi.id", "bandwagon.asia"],
  },
  {
    id: 'bol4-jakarta-2026',
    artist: 'BOL4 (Bolbbalgan4)',
    tour: '2026-2027 BOL4 CONCERT TOUR [Red Square]',
    genre: 'kpop', emoji: '🔴',
    dates: ["14 November 2026"],
    rawDate: new Date('2026-11-14'),
    time: 'TBA',
    venue: 'Balai Sarbini',
    city: 'Jakarta Selatan',
    promotor: 'TBA',
    ticketPlatform: 'TBA',
    ticketUrl: 'https://www.list-concert-tour.web.id',
    priceRange: 'TBA',
    priceMin: 0, priceMax: 0,
    ticketCategories: [
      { name: 'Semua kategori', price: 'TBA' },
    ],
    confirmStatus: 'past', hot: false,
    description: 'BOL4 merayakan 10 tahun debut lewat tur konser Red Square yang melewati Seoul, Jakarta, Melbourne, Sydney, Bangkok, Hong Kong, Taipei, dan Tokyo.',
    sources: ["allkpop.com", "chosun.com"],
  },
  {
    id: 'hwang-in-youp-jakarta-2026',
    artist: 'Hwang In Youp',
    tour: '2026 Fan Meeting Tour [To You]',
    genre: 'kpop', emoji: '💌',
    dates: ["24 Oktober 2026"],
    rawDate: new Date('2026-10-24'),
    time: '19.00 WIB',
    venue: 'Jakarta Concert Hall at MNC Center',
    city: 'Jakarta',
    promotor: 'TBA',
    ticketPlatform: 'TBA',
    ticketUrl: 'https://www.list-concert-tour.web.id',
    priceRange: 'TBA',
    priceMin: 0, priceMax: 0,
    ticketCategories: [
      { name: 'Semua kategori', price: 'TBA' },
    ],
    confirmStatus: 'past', hot: false,
    description: 'Fan meeting aktor Hwang In Youp di Jakarta, bagian dari tur To You yang mencakup 11 kota di Asia dan Amerika Selatan.',
    sources: ["soompi.com", "gmanetwork.com"],
  },
  {
    id: 'pestapora-2026',
    artist: 'Pestapora 2026',
    tour: 'Pestapora 2026',
    genre: 'indie', emoji: '🎪',
    dates: ["25 September 2026", "26 September 2026", "27 September 2026"],
    rawDate: new Date('2026-09-25'),
    time: 'TBA',
    venue: 'Gambir Expo & Hall D2 JIExpo',
    city: 'Jakarta Pusat',
    promotor: 'Boss Creator',
    ticketPlatform: 'pestapora.com',
    ticketUrl: 'https://www.pestapora.com',
    priceRange: 'TBA',
    priceMin: 0, priceMax: 0,
    ticketCategories: [
      { name: 'Semua kategori', price: 'TBA' },
    ],
    confirmStatus: 'past', hot: false,
    description: 'Festival musik Indonesia tiga hari dengan ratusan musisi lokal, edisi kelima, diselenggarakan Boss Creator.',
    sources: ["whatsnewindonesia.com"],
  },
  {
    id: 'five-sos-jakarta-2026-dec',
    artist: '5 Seconds of Summer (5SOS) - Show 2',
    tour: "EVERYONE'S A STAR! World Tour",
    genre: 'pop', emoji: '⭐',
    dates: ["6 Desember 2026"],
    rawDate: new Date('2026-12-06'),
    time: 'TBA',
    venue: 'Indonesia Arena, GBK',
    city: 'Senayan, Jakarta Pusat',
    promotor: 'Live Nation Asia',
    ticketPlatform: '5sosjakarta.com',
    ticketUrl: 'https://5sosjakarta.com',
    priceRange: 'TBA',
    priceMin: 0, priceMax: 0,
    ticketCategories: [
      { name: 'Semua kategori', price: 'TBA' },
    ],
    confirmStatus: 'confirmed', hot: false,
    description: "Show kedua 5 Seconds of Summer di Indonesia Arena GBK, sekaligus penutup EVERYONE'S A STAR! World Tour 2026. Show pertama 14 November 2026.",
    sources: ["rri.co.id", "asianews.network"],
  },
  {
    id: 'top-pre-studio-jakarta-2026',
    artist: 'T.O.P',
    tour: 'T.O.P PRE-STUDIO 2026',
    genre: 'kpop', emoji: '🎤',
    dates: ["19 September 2026"],
    rawDate: new Date('2026-09-19'),
    time: '19.00 WIB',
    venue: 'Istora Senayan',
    city: 'Senayan, Jakarta',
    promotor: 'TONZ Entertainment',
    ticketPlatform: 'TBA',
    ticketUrl: 'https://www.list-concert-tour.web.id',
    priceRange: 'TBA',
    priceMin: 0, priceMax: 0,
    ticketCategories: [
      { name: 'Semua kategori', price: 'TBA' },
    ],
    confirmStatus: 'cancelled', hot: false,
    description: 'Fan meeting T.O.P (eks BIGBANG) dibatalkan promotor pada 10 September 2026, sembilan hari sebelum acara, dengan alasan "kondisi lokal". Informasi refund lewat platform tiket resmi.',
    sources: ["allkpop.com", "voi.id", "chosun.com"],
  },
  {
    id: 'toto-jakarta-2027',
    artist: 'TOTO',
    tour: 'TOTO 50th Anniversary Tour 2027',
    genre: 'rock', emoji: '🎸',
    dates: ["2 April 2027"],
    rawDate: new Date('2027-04-02'),
    time: 'TBA',
    venue: 'Beach City International Stadium',
    city: 'Ancol, Jakarta Utara',
    promotor: 'Color Asia Live',
    ticketPlatform: 'TBA',
    ticketUrl: 'https://www.list-concert-tour.web.id',
    priceRange: 'TBA',
    priceMin: 0, priceMax: 0,
    ticketCategories: [
      { name: 'Semua kategori', price: 'TBA' },
    ],
    confirmStatus: 'confirmed', hot: false,
    description: "Band rock legendaris TOTO (Africa, Rosanna, Hold the Line) menggelar konser di Jakarta dalam rangkaian TOTO 50th Anniversary Tour 2027, menandai lima dekade sejak berdiri pada 1977. Jakarta menjadi bagian dari tur Asia pada Maret–April sebelum tur Eropa musim panas. Harga dan penjualan tiket belum diumumkan.",
    sources: ["jpnn.com"],
  },
  {
    id: 'malcolm-todd-jakarta-2026',
    artist: 'Malcolm Todd',
    tour: 'Do That Again Tour',
    genre: 'indie', emoji: '🎸',
    dates: ["12 Desember 2026"],
    rawDate: new Date('2026-12-12'),
    time: 'TBA',
    venue: 'GBK Basketball Hall',
    city: 'Senayan, Jakarta Pusat',
    promotor: 'TBA',
    ticketPlatform: 'TBA',
    ticketUrl: 'https://www.list-concert-tour.web.id',
    priceRange: 'TBA',
    priceMin: 0, priceMax: 0,
    ticketCategories: [
      { name: 'Semua kategori', price: 'TBA' },
    ],
    confirmStatus: 'confirmed', hot: false,
    description: 'Penyanyi-penulis lagu dan gitaris asal Amerika Malcolm Todd menutup bagian pertama Do That Again Tour internasionalnya di Jakarta, setelah Taipei, Yokohama, Manila, Singapura, Seoul, Bangkok, dan Kuala Lumpur.',
    sources: ["ticketnews.com", "livenation.com", "bandsintown.com"],
  },
  {
    id: 'n-flying-jakarta-2027',
    artist: 'N.Flying',
    tour: "2026-2027 N.Flying LIVE '&CON5 : into REM'",
    genre: 'kpop', emoji: '🎸',
    dates: ["10 Januari 2027"],
    rawDate: new Date('2027-01-10'),
    time: 'TBA',
    venue: 'GBK Basketball Hall',
    city: 'Senayan, Jakarta Pusat',
    promotor: 'TBA',
    ticketPlatform: 'TBA',
    ticketUrl: 'https://www.list-concert-tour.web.id',
    priceRange: 'TBA',
    priceMin: 0, priceMax: 0,
    ticketCategories: [
      { name: 'Semua kategori', price: 'TBA' },
    ],
    confirmStatus: 'confirmed', hot: false,
    description: 'Band rock asal Korea Selatan N.Flying menggelar &CON5 : into REM di Jakarta, dua hari setelah show di Surabaya (8 Januari 2027, Jawa Pos Arena).',
    sources: ["topstarnews.net", "soompi.com"],
  },
  {
    id: 'akmu-jakarta-2027',
    artist: 'AKMU',
    tour: 'AKMU ASIA TOUR 2027 [AKDONGDEUL]',
    genre: 'kpop', emoji: '🎤',
    dates: ["23 Januari 2027"],
    rawDate: new Date('2027-01-23'),
    time: 'TBA',
    venue: 'The Kasablanka Hall',
    city: 'Jakarta Selatan',
    promotor: 'TBA',
    ticketPlatform: 'TBA',
    ticketUrl: 'https://www.list-concert-tour.web.id',
    priceRange: 'TBA',
    priceMin: 0, priceMax: 0,
    ticketCategories: [
      { name: 'Semua kategori', price: 'TBA' },
    ],
    confirmStatus: 'confirmed', hot: false,
    description: 'Duo kakak-adik AKMU (Lee Chanhyuk dan Lee Suhyun) memulai AKDONGDEUL Asia Tour 2027 yang mencakup sembilan kota, antara lain Taipei, Jakarta, Hong Kong, Singapura, Bangkok, Osaka, dan Tokyo.',
    sources: ["kpop-concert.jp", "soompi.com"],
  },
  {
    id: 'exo-kase-jakarta-2027',
    artist: 'EXO-KASE',
    tour: 'EXO-KASE Fancon Tour - SILENT CITY',
    genre: 'kpop', emoji: '🌆',
    dates: ["30 Januari 2027"],
    rawDate: new Date('2027-01-30'),
    time: '19.00 WIB',
    venue: 'Beach City International Stadium',
    city: 'Ancol, Jakarta Utara',
    promotor: 'TBA',
    ticketPlatform: 'LOKET',
    ticketUrl: 'http://kaisehunjakarta2027.com/',
    priceRange: 'TBA',
    priceMin: 0, priceMax: 0,
    ticketCategories: [
      { name: 'Semua kategori', price: 'TBA' },
    ],
    confirmStatus: 'confirmed', hot: false,
    description: 'Unit baru EXO, Kai dan Sehun, menggelar fan concert tour perdana SILENT CITY di delapan kota Asia. Tiket lewat LOKET, dengan pre-sale untuk anggota EXO-L Membership (Global) lewat Weverse.',
    sources: ["weverse.io", "soompi.com", "allkpop.com"],
  },
  {
    id: 'txt-jakarta-2027',
    artist: 'TOMORROW X TOGETHER (TXT)',
    tour: 'TXT WORLD TOUR <STEAL THE WIND>',
    genre: 'kpop', emoji: '🌬️',
    dates: ["20 Maret 2027"],
    rawDate: new Date('2027-03-20'),
    time: 'TBA',
    venue: 'TBA',
    city: 'Jakarta',
    promotor: 'TBA',
    ticketPlatform: 'TBA',
    ticketUrl: 'https://www.list-concert-tour.web.id',
    priceRange: 'TBA',
    priceMin: 0, priceMax: 0,
    ticketCategories: [
      { name: 'Semua kategori', price: 'TBA' },
    ],
    confirmStatus: 'confirmed', hot: false,
    description: 'TXT membawa tur dunia STEAL THE WIND ke Jakarta setelah Kuala Lumpur (13 Maret 2027). Venue dan penjualan tiket belum diumumkan.',
    sources: ["yahoo.com", "khan.co.kr", "soompi.com"],
  },
  {
    id: 'nct-wish-jakarta-2027',
    artist: 'NCT WISH',
    tour: "NCT WISH 2nd CONCERT TOUR 'INTO THE WISH : Face Our WISH'",
    genre: 'kpop', emoji: '💫',
    dates: ["10 April 2027"],
    rawDate: new Date('2027-04-10'),
    time: 'TBA',
    venue: 'ICE BSD City Hall 5',
    city: 'Tangerang',
    promotor: 'TBA',
    ticketPlatform: 'TBA',
    ticketUrl: 'https://www.list-concert-tour.web.id',
    priceRange: 'TBA',
    priceMin: 0, priceMax: 0,
    ticketCategories: [
      { name: 'Semua kategori', price: 'TBA' },
    ],
    confirmStatus: 'confirmed', hot: false,
    description: 'NCT WISH kembali ke Indonesia lewat tur konser kedua INTO THE WISH : Face Our WISH di ICE BSD Hall 5.',
    sources: ["voi.id"],
  },
  {
    id: 'iu-jakarta-2027',
    artist: 'IU',
    tour: '2027 IU WORLD TOUR',
    genre: 'kpop', emoji: '💜',
    dates: ["8 Mei 2027", "9 Mei 2027"],
    rawDate: new Date('2027-05-08'),
    time: 'TBA',
    venue: 'Jakarta International Stadium (JIS)',
    city: 'Jakarta Utara',
    promotor: 'TBA',
    ticketPlatform: 'TBA',
    ticketUrl: 'https://www.list-concert-tour.web.id',
    priceRange: 'TBA',
    priceMin: 0, priceMax: 0,
    ticketCategories: [
      { name: 'Semua kategori', price: 'TBA' },
    ],
    confirmStatus: 'confirmed', hot: false,
    description: 'IU membuka tur dunia 2027 di Bangkok (16–17 Januari) dengan 19 show di 10 kota Asia dan Australia, termasuk Tokyo Dome. Jakarta, dua malam di JIS, menjadi tanggal terakhir dalam jadwal awal. Tiket belum diumumkan.',
    sources: ["soompi.com", "allkpop.com", "bandwagon.asia"],
  }

];

/* ============================================
   UTILITY
   ============================================ */
// Hari terakhir konser: endDate (jika tanggalnya tidak berurutan) atau rawDate + (jumlah tanggal - 1) hari
const lastDay  = c => c.endDate || new Date(c.rawDate.getTime() + Math.max(0, (c.dates || []).length - 1) * 86400000);
// Lewat = hari terakhir sudah berakhir (24.00 WIB = 17.00 UTC). Konser dibatalkan tidak pernah dianggap mendatang.
const isPast   = c => c.confirmStatus === 'cancelled' || lastDay(c).getTime() + 17 * 3600000 < TODAY;
const isRumor  = c => c.confirmStatus === 'rumor';
const genreLabel = g => ({ kpop:'K-Pop', pop:'Pop / R&B', rock:'Rock / Metal', jazz:'Jazz', indie:'Indie / Festival' }[g] || g);

// Auto-detect past concerts: normalize confirmStatus & hot based on date
CONCERTS.forEach(c => {
  if (isPast(c) && c.confirmStatus !== 'rumor' && c.confirmStatus !== 'cancelled') {
    c.confirmStatus = 'past';
    c.hot = false;
  }
});

// Expose globals agar features.js bisa pakai
window.isPast  = isPast;
window.isRumor = isRumor;

/* ============================================
   RENDER CARDS
   ============================================ */
function getArtistImage(id) {
  return ARTIST_IMAGES[id] || null;
}

function renderCards(list) {
  const grid     = document.getElementById('concertsGrid');
  const noResult = document.getElementById('noResult');

  if (!list.length) {
    grid.innerHTML = '';
    noResult.classList.remove('hidden');
    // Pesan kontekstual: wishlist kosong vs tidak ada hasil pencarian
    const msgEl = noResult.querySelector('p');
    if (msgEl) {
      if (typeof activeFilter !== 'undefined' && activeFilter === 'wishlist') {
        msgEl.innerHTML = '❤️ Wishlist kamu masih kosong.<br><span style="font-size:0.85rem;opacity:0.7">Tambahkan konser favorit dengan klik tombol 🤍 Wishlist pada card konser.</span>';
      } else {
        msgEl.textContent = '😔 Tidak ada konser yang cocok dengan pencarian kamu.';
      }
    }
    return;
  }
  noResult.classList.add('hidden');

  grid.innerHTML = list.map(c => {
    const past  = isPast(c);
    const rumor = isRumor(c);
    const cancelled = c.confirmStatus === 'cancelled';
    const statusLabel = cancelled ? 'Dibatalkan' : past ? 'Sudah Lewat' : rumor ? 'Rumor' : 'Confirmed';
    const statusClass = cancelled ? 'badge-status-cancelled' : past ? 'badge-status-past' : rumor ? 'badge-status-rumor' : 'badge-status-upcoming';
    const priceDisplay = c.priceMin > 0
      ? `Rp ${(c.priceMin/1e6).toFixed(1).replace('.0','')}jt – Rp ${(c.priceMax/1e6).toFixed(1).replace('.0','')}jt`
      : rumor ? '⚠️ Belum diumumkan' : c.priceRange;
    const img = getArtistImage(c.id);
    const cardBgStyle = img
      ? `style="background-image:url('${img}');background-size:cover;background-position:center top;"`
      : '';

    return `
      <div class="concert-card${past?' past':''}${rumor?' rumor-card':''}" onclick="openModal('${c.id}')">
        <div class="card-header${img?' has-photo':''}" ${cardBgStyle}>
          ${!img ? `<div class="card-bg-emoji">${c.emoji}</div>` : ''}
          ${img ? `<img src="${img}" alt="${c.artist}" loading="lazy" width="1" height="1" style="position:absolute;width:1px;height:1px;opacity:0;pointer-events:none;" aria-hidden="true" />` : ''}
          <div class="card-overlay"></div>
          <div class="card-badges">
            <span class="badge badge-genre-${c.genre}">${genreLabel(c.genre)}</span>
            <span class="badge ${statusClass}">${past?'':'rumor'===c.confirmStatus?'🔮 ':'✅ '}${statusLabel}</span>
            ${c.hot ? '<span class="badge badge-hot">🔥 Hot</span>' : ''}
          </div>
        </div>
        <div class="card-body">
          <div class="card-artist">${c.artist}</div>
          <div class="card-tour">${c.tour}</div>
          ${rumor ? '<div class="rumor-banner">⚠️ Belum ada pengumuman resmi</div>' : ''}
          <div class="card-meta">
            <div class="meta-row"><span class="meta-icon">📅</span><span class="meta-text"><strong>${c.dates.join(' &amp; ')}</strong></span></div>
            <div class="meta-row"><span class="meta-icon">🕐</span><span class="meta-text">${c.time}</span></div>
            <div class="meta-row"><span class="meta-icon">📍</span><span class="meta-text"><strong>${c.venue}</strong><br>${c.city}</span></div>
            <div class="meta-row"><span class="meta-icon">🎟️</span><span class="meta-text">${c.promotor}</span></div>
          </div>
          <div class="card-price${rumor?' card-price-rumor':''}">
            <div>
              <div class="price-label">${rumor ? '⚠️ Status Harga' : 'Harga Tiket'}</div>
              <div class="price-range">${priceDisplay}</div>
            </div>
            <span style="font-size:1.4rem">${rumor ? '❓' : '💳'}</span>
          </div>
          <div class="card-footer">
            ${!past && !rumor
              ? `<a class="btn btn-primary" href="${c.ticketUrl}" target="_blank" rel="noopener" aria-label="Beli Tiket ${c.artist}" onclick="event.stopPropagation()">🎫 Beli Tiket</a>`
              : rumor
                ? `<button class="btn btn-rumor-disabled" disabled aria-label="Tiket ${c.artist} belum dikonfirmasi">🔮 Belum Dikonfirmasi</button>`
                : `<button class="btn btn-disabled" disabled aria-label="Konser ${c.artist} sudah selesai">Konser Selesai</button>`
            }
            <button class="btn btn-secondary" onclick="openModal('${c.id}');event.stopPropagation()">Detail ›</button>
          </div>
        </div>
      </div>`;
  }).join('');
}

/* ============================================
   RENDER HIGHLIGHTS
   ============================================ */
function renderHighlights() {
  const row = document.getElementById('highlightsRow');
  if (!row) return;

  const upcoming = CONCERTS.filter(c => !isPast(c));
  // Hot concerts dulu, sisanya urut tanggal terdekat
  const hot    = upcoming.filter(c => c.hot);
  const nonHot = upcoming.filter(c => !c.hot).sort((a, b) => a.rawDate - b.rawDate);
  const picks  = [...hot, ...nonHot].slice(0, 6);

  if (!picks.length) {
    row.innerHTML = '<p style="color:var(--text-muted);text-align:center;padding:24px 0">Belum ada konser mendatang.</p>';
    return;
  }

  row.innerHTML = picks.map(c => {
    const img = getArtistImage(c.id);
    const bgStyle = img
      ? `style="background-image:url('${img}');background-size:cover;background-position:center top;"`
      : '';
    return `
    <div class="highlight-card${isRumor(c)?' highlight-rumor':''}${img?' has-photo':''}" onclick="openModal('${c.id}')" ${bgStyle}>
      <div class="hl-overlay"></div>
      <div class="hl-content">
        ${!img ? `<span class="hl-emoji">${c.emoji}</span>` : ''}
        <div class="hl-artist">${c.artist}</div>
        ${isRumor(c) ? '<div class="hl-rumor-badge">🔮 Rumor</div>' : ''}
        <div class="hl-date">📅 ${c.dates[0]}</div>
        <div class="hl-desc">${c.venue} · ${c.city.split(',')[0]}</div>
      </div>
    </div>`;
  }).join('');
}

/* ============================================
   MODAL
   ============================================ */
function openModal(id) {
  const c = CONCERTS.find(x => x.id === id);
  if (!c) return;
  const past  = isPast(c);
  const rumor = isRumor(c);

  const ticketHtml = c.ticketCategories.map(t =>
    `<div class="ticket-cat"><span class="ticket-cat-name">${t.name}</span><span class="ticket-cat-price">${t.price}</span></div>`
  ).join('');

  const lineupHtml = c.lineup
    ? `<div class="lineup-tags">${c.lineup.map(a=>`<span class="lineup-tag">${a}</span>`).join('')}</div>`
    : '';

  const rumorBoxHtml = rumor && c.rumorDetail
    ? `<div class="rumor-detail-box"><div class="rumor-detail-title">🔮 Kenapa ini masih Rumor?</div><p>${c.rumorDetail}</p></div>`
    : '';

  const img = getArtistImage(c.id);
  const heroStyle = img ? `style="background-image:url('${img}');background-size:cover;background-position:center 20%;"` : '';

  document.getElementById('modalContent').innerHTML = `
    <div class="modal-hero${img ? ' modal-hero-photo' : ''}" ${heroStyle}>
      ${img ? '<div class="modal-hero-overlay"></div>' : ''}
      <div class="modal-hero-inner">
        ${!img ? `<span class="modal-emoji">${c.emoji}</span>` : ''}
        <div class="modal-artist">${c.artist}</div>
        <div class="modal-tour">${c.tour}</div>
        <div class="modal-badges">
          <span class="badge badge-genre-${c.genre}">${genreLabel(c.genre)}</span>
          <span class="badge badge-status-${c.confirmStatus==='cancelled'?'cancelled':past?'past':rumor?'rumor':'upcoming'}">${c.confirmStatus==='cancelled'?'Dibatalkan':past?'Sudah Lewat':rumor?'🔮 Rumor':'✅ Confirmed'}</span>
          ${c.hot ? '<span class="badge badge-hot">🔥 Hot</span>' : ''}
        </div>
      </div>
    </div>
    ${rumorBoxHtml}
    <div class="modal-details">
      <div class="detail-box"><div class="detail-label">📅 Tanggal</div><div class="detail-value">${c.dates.join('<br>')}</div></div>
      <div class="detail-box"><div class="detail-label">🕐 Jam Mulai</div><div class="detail-value">${c.time}</div></div>
      <div class="detail-box" style="grid-column:1/-1"><div class="detail-label">📍 Venue</div><div class="detail-value">${c.venue}<br><span style="font-weight:400;color:var(--text-sub);font-size:0.85rem">${c.city}</span></div></div>
      <div class="detail-box"><div class="detail-label">🎟️ Promotor</div><div class="detail-value">${c.promotor}</div></div>
      <div class="detail-box"><div class="detail-label">💳 Platform Tiket</div><div class="detail-value">${c.ticketPlatform}</div></div>
      <div class="detail-box" style="grid-column:1/-1"><div class="detail-label">💰 Range Harga</div><div class="detail-value price-color">${c.priceRange}</div></div>
    </div>
    <div class="modal-desc">${c.description}</div>
    ${lineupHtml ? `<div class="modal-ticket-area"><h4>🎤 Lineup</h4>${lineupHtml}</div>` : ''}
    <div class="modal-ticket-area"><h4>🎫 Kategori Tiket</h4><div class="ticket-categories">${ticketHtml}</div></div>
    <div class="modal-actions">
      ${!past && !rumor
        ? `<a class="btn btn-primary" href="${c.ticketUrl}" target="_blank" rel="noopener">🎫 Beli Tiket Sekarang</a>`
        : rumor
          ? `<a class="btn btn-rumor-outline" href="${c.ticketUrl && c.ticketUrl !== '#' ? c.ticketUrl : 'https://www.google.com/search?q=' + encodeURIComponent(c.artist + ' Jakarta concert 2026')}" target="_blank" rel="noopener">🔔 Pantau Info Resmi</a>`
          : `<button class="btn btn-disabled" disabled>Konser Telah Selesai</button>`
      }
    </div>
    <div class="modal-disclaimer">
      ${rumor
        ? '⚠️ <b>DISCLAIMER:</b> Konser ini BELUM dikonfirmasi secara resmi. Jangan beli tiket dari pihak tidak resmi!'
        : '⚠️ <b>Disclaimer:</b> Harga tiket dapat berubah. Selalu cek platform resmi sebelum membeli.'
      }
    </div>
    ${c.sources ? `<div class="modal-sources">Sumber: ${c.sources.join(' · ')}</div>` : ''}
  `;

  document.getElementById('modalOverlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('modalOverlay').classList.remove('open');
  document.body.style.overflow = '';
}

document.getElementById('modalClose').addEventListener('click', closeModal);
document.getElementById('modalOverlay').addEventListener('click', e => { if (e.target === e.currentTarget) closeModal(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

/* ============================================
   FILTER & SEARCH
   ============================================ */
let activeFilter = 'all';
let searchQuery  = '';

function applyFilters() {
  let result = [...CONCERTS];

  if      (activeFilter === 'kpop')      result = result.filter(c => c.genre === 'kpop');
  else if (activeFilter === 'pop')       result = result.filter(c => c.genre === 'pop');
  else if (activeFilter === 'rock')      result = result.filter(c => c.genre === 'rock');
  else if (activeFilter === 'jazz')      result = result.filter(c => c.genre === 'jazz');
  else if (activeFilter === 'indie')     result = result.filter(c => c.genre === 'indie');
  else if (activeFilter === 'confirmed') result = result.filter(c => c.confirmStatus === 'confirmed' && !isPast(c));
  else if (activeFilter === 'rumor')     result = result.filter(c => isRumor(c));
  else if (activeFilter === 'upcoming')  result = result.filter(c => !isPast(c));
  else if (activeFilter === 'past')      result = result.filter(c => isPast(c));
  else if (activeFilter === 'wishlist')  result = result.filter(c => getWishlist().includes(c.id));

  if (searchQuery.trim()) {
    const q = searchQuery.toLowerCase();
    result = result.filter(c =>
      c.artist.toLowerCase().includes(q) ||
      c.tour.toLowerCase().includes(q) ||
      c.venue.toLowerCase().includes(q) ||
      c.city.toLowerCase().includes(q) ||
      (c.lineup && c.lineup.some(a => a.toLowerCase().includes(q)))
    );
  }

  // Terapkan sort jika SortOptions sudah tersedia
  if (typeof SortOptions !== 'undefined') {
    result = SortOptions.apply(result);
  }

  renderCards(result);
}

document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', function () {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    this.classList.add('active');
    activeFilter = this.dataset.filter;
    applyFilters();
    document.getElementById('concertsGrid').scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

document.getElementById('searchInput').addEventListener('input', function () {
  searchQuery = this.value;
  const el    = this;
  const start = el.selectionStart;
  const end   = el.selectionEnd;
  applyFilters();
  // Kembalikan focus & cursor position setelah re-render cards
  requestAnimationFrame(() => {
    el.focus();
    el.setSelectionRange(start, end);
  });
});

/* ============================================
   NAVBAR SCROLL
   ============================================ */
window.addEventListener('scroll', () => {
  document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 50);
});

/* ============================================
   STATS
   ============================================ */
function updateStats() {
  document.getElementById('totalConcerts').textContent  = CONCERTS.length;
  document.getElementById('confirmedCount').textContent = CONCERTS.filter(c => c.confirmStatus === 'confirmed').length;
  document.getElementById('rumorCount').textContent     = CONCERTS.filter(c => isRumor(c)).length;
}

/* ============================================
   FITUR 1 — COUNTDOWN TIMER
   ============================================ */
// Parse concert time string (e.g. "19:30 WIB") and combine with rawDate
// so countdown uses actual concert start time, not midnight UTC.
function getConcertDateTime(c) {
  if (!c.time || c.time === 'TBA') return c.rawDate;
  const match = c.time.match(/(\d{1,2}):(\d{2})/);
  if (!match) return c.rawDate;
  const hours   = parseInt(match[1], 10);
  const minutes = parseInt(match[2], 10);
  // WIB = UTC+7 → subtract 7 to get UTC
  const d = new Date(c.rawDate);
  d.setUTCHours(hours - 7, minutes, 0, 0);
  return d;
}

function getCountdown(c) {
  const target = getConcertDateTime(c);
  const now  = new Date();
  const diff = target - now;
  if (diff <= 0) return null;
  const d = Math.floor(diff / 86400000);
  const h = Math.floor((diff % 86400000) / 3600000);
  const m = Math.floor((diff % 3600000)  / 60000);
  const s = Math.floor((diff % 60000)    / 1000);
  return { d, h, m, s };
}

function renderCountdown(c) {
  if (isPast(c) || isRumor(c)) return '';
  const cd = getCountdown(c);
  if (!cd) return `<div class="countdown-past">Konser sedang berlangsung / sudah selesai</div>`;
  return `
    <div class="countdown-wrap" data-id="${c.id}">
      <div class="cd-box"><span class="cd-num" data-field="d">${cd.d}</span><span class="cd-label">Hari</span></div>
      <div class="cd-sep">:</div>
      <div class="cd-box"><span class="cd-num" data-field="h">${String(cd.h).padStart(2,'0')}</span><span class="cd-label">Jam</span></div>
      <div class="cd-sep">:</div>
      <div class="cd-box"><span class="cd-num" data-field="m">${String(cd.m).padStart(2,'0')}</span><span class="cd-label">Menit</span></div>
      <div class="cd-sep">:</div>
      <div class="cd-box"><span class="cd-num" data-field="s">${String(cd.s).padStart(2,'0')}</span><span class="cd-label">Detik</span></div>
    </div>`;
}

// Tick semua countdown di halaman setiap detik
setInterval(() => {
  document.querySelectorAll('.countdown-wrap[data-id]').forEach(wrap => {
    const c  = CONCERTS.find(x => x.id === wrap.dataset.id);
    if (!c) return;
    const cd = getCountdown(c);
    if (!cd) { wrap.outerHTML = `<div class="countdown-past">Segera dimulai!</div>`; return; }
    wrap.querySelector('[data-field="d"]').textContent = cd.d;
    wrap.querySelector('[data-field="h"]').textContent = String(cd.h).padStart(2,'0');
    wrap.querySelector('[data-field="m"]').textContent = String(cd.m).padStart(2,'0');
    wrap.querySelector('[data-field="s"]').textContent = String(cd.s).padStart(2,'0');
  });
}, 1000);

/* ============================================
   FITUR 2 — TOAST NOTIFICATION
   ============================================ */
function showToast(msg, type = 'info', duration = 3000) {
  const container = document.getElementById('toastContainer');
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.textContent = msg;
  container.appendChild(toast);
  requestAnimationFrame(() => {
    requestAnimationFrame(() => toast.classList.add('show'));
  });
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 350);
  }, duration);
}

/* ============================================
   FITUR 3 — WISHLIST (localStorage)
   ============================================ */
function getWishlist() {
  try { return JSON.parse(localStorage.getItem('concertid_wishlist') || '[]'); }
  catch { return []; }
}
function saveWishlist(list) {
  localStorage.setItem('concertid_wishlist', JSON.stringify(list));
}
function isWishlisted(id) { return getWishlist().includes(id); }

function toggleWishlist(id) {
  const list = getWishlist();
  const idx  = list.indexOf(id);
  if (idx === -1) {
    list.push(id);
    showToast('❤️ Ditambahkan ke Wishlist!', 'success');
  } else {
    list.splice(idx, 1);
    showToast('💔 Dihapus dari Wishlist', 'info');
  }
  saveWishlist(list);
  updateWishlistCount();
  // Re-render kartu yang bersangkutan agar ikon berubah
  applyFilters();
}

function updateWishlistCount() {
  const count = getWishlist().length;
  const badge = document.getElementById('wishlistCount');
  if (!badge) return;
  badge.textContent = count;
  badge.style.display = count > 0 ? 'inline-flex' : 'none';
}


/* ============================================
   FITUR 5 — SHARE PANEL (WA / IG / TG / Copy)
   ============================================ */
let _shareTarget = null;

function openSharePanel(id) {
  _shareTarget = CONCERTS.find(x => x.id === id);
  if (!_shareTarget) return;
  const c    = _shareTarget;
  const url  = `${window.location.origin}${window.location.pathname}?concert=${c.id}`;
  const text = `🎵 ${c.artist} — ${c.dates[0]} di ${c.venue.split('(')[0].trim()}, Jakarta!\nCek info lengkap & harga tiket di ConcertID 👇\n${url}`;

  document.getElementById('sharePanelSubtitle').textContent = `${c.artist} · ${c.dates[0]}`;

  // WhatsApp
  document.getElementById('shareWa').href = `https://wa.me/?text=${encodeURIComponent(text)}`;

  // Instagram — copy caption ke clipboard lalu buka Instagram
  document.getElementById('shareIg').onclick = () => {
    navigator.clipboard.writeText(text).then(() => {
      showToast('📋 Caption disalin! Buka Instagram dan paste di caption Story/Post kamu.', 'info', 4000);
      setTimeout(() => window.open('https://www.instagram.com/', '_blank'), 800);
    }).catch(() => {
      showToast('Buka Instagram dan bagikan secara manual.', 'info', 3000);
      setTimeout(() => window.open('https://www.instagram.com/', '_blank'), 600);
    });
    closeSharePanel();
  };

  // Telegram
  document.getElementById('shareTg').href = `https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(`🎵 ${c.artist} — ${c.dates[0]} di ${c.venue.split('(')[0].trim()}\nCek info & harga tiket di ConcertID:`)}`;

  // Copy Link
  document.getElementById('shareCopy').onclick = () => {
    navigator.clipboard.writeText(url).then(() => {
      showToast('🔗 Link berhasil disalin!', 'success');
      closeSharePanel();
    });
  };

  document.getElementById('sharePanel').classList.add('open');
  document.getElementById('shareBackdrop').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeSharePanel() {
  document.getElementById('sharePanel').classList.remove('open');
  document.getElementById('shareBackdrop').classList.remove('open');
  document.body.style.overflow = '';
}

document.getElementById('sharePanelClose').addEventListener('click', closeSharePanel);
document.getElementById('shareBackdrop').addEventListener('click', closeSharePanel);

/* ============================================
   FITUR 6 — DEEP LINK (URL ?concert=id, ?q=keyword)
   ============================================ */
function handleDeepLink() {
  const params = new URLSearchParams(window.location.search);
  const cid    = params.get('concert');
  if (cid && CONCERTS.find(x => x.id === cid)) {
    setTimeout(() => openModal(cid), 400);
  }
  // ?q= backs the SearchAction urlTemplate in index.html's WebSite JSON-LD.
  // Without it the markup would advertise a search endpoint that does not exist.
  const q = params.get('q');
  if (q && q.trim()) {
    searchQuery = q;
    const input = document.getElementById('searchInput');
    if (input) input.value = q;
    applyFilters();
  }
}

/* ============================================
   FITUR 7 — HARGA VISUAL (progress bars)
   ============================================ */
function getPriceBadge(min) {
  if (min === 0)          return { cls: '', label: 'TBA' };
  if (min < 1000000)      return { cls: 'badge-affordable', label: '💚 Terjangkau' };
  if (min < 2000000)      return { cls: 'badge-premium',    label: '💜 Premium' };
  return                         { cls: 'badge-luxury',     label: '⭐ Luxury' };
}

function renderPriceVisual(c) {
  if (!c.ticketCategories || c.ticketCategories.length === 0) return '';
  // Only render if we have real prices
  const hasPrices = c.ticketCategories.some(t => t.price.startsWith('Rp'));
  if (!hasPrices) return '';

  const badge    = getPriceBadge(c.priceMin);
  const maxPrice = Math.max(...c.ticketCategories
    .map(t => parseInt(t.price.replace(/\D/g, '')) || 0)
    .filter(v => v > 0));
  if (!maxPrice) return '';

  const bars = c.ticketCategories
    .filter(t => t.price.startsWith('Rp'))
    .map(t => {
      const val = parseInt(t.price.replace(/\D/g, '')) || 0;
      const pct = Math.round((val / maxPrice) * 100);
      const fmt = val >= 1000000
        ? `${(val/1000000).toFixed(1).replace('.0','')}jt`
        : `${(val/1000).toFixed(0)}rb`;
      return `
        <div class="price-bar-row">
          <span class="price-bar-name" title="${t.name}">${t.name}</span>
          <div class="price-bar-track"><div class="price-bar-fill" style="width:${pct}%"></div></div>
          <span class="price-bar-val">${fmt}</span>
        </div>`;
    }).join('');

  return `
    <div class="price-visual">
      <div class="price-visual-header">
        <span class="price-visual-label">Harga Tiket</span>
        ${badge.label !== 'TBA' ? `<span class="price-visual-badge ${badge.cls}">${badge.label}</span>` : ''}
      </div>
      <div class="price-bars">${bars}</div>
    </div>`;
}

/* ============================================
   FITUR 8 — VENUE MAPS (Google Maps embed)
   ============================================ */
const VENUE_MAPS = {
  'Gelora Bung Karno':       'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.1!2d106.8027!3d-6.2183!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f3e945e34b9d%3A0x5371bf0fdad786a2!2sGelora%20Bung%20Karno!5e0!3m2!1sid!2sid',
  'Stadion Madya':           'https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d3966.2!2d106.8015!3d-6.2195!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f3e7e4b0e4a7%3A0x301576d14feb6800!2sStadion%20Madya%20Gelora%20Bung%20Karno!5e0!3m2!1sid!2sid!4v1720000000000',
  'Jakarta International':   'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.9!2d106.8619!3d-6.1482!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e6a1d39c8b1b1e1%3A0x4e1b1a1a1a1a1a1a!2sJakarta%20International%20Stadium!5e0!3m2!1sid!2sid',
  'NICE PIK':                'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.5!2d106.7305!3d-6.1023!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e6a0000000000001%3A0x1!2sNICE%20PIK2!5e0!3m2!1sid!2sid',
  'ICE BSD':                 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.8!2d106.6637!3d-6.2991!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e68e9b7c55f5555%3A0x5!2sICE%20BSD%20City!5e0!3m2!1sid!2sid',
  'Beach City':              'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.2!2d106.8403!3d-6.1258!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e6a1d5b5b5b5b5b%3A0x6!2sBeach%20City%20International%20Stadium!5e0!3m2!1sid!2sid',
  'Ancol':                   'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.1!2d106.8362!3d-6.1267!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e6a1d4c4c4c4c4c%3A0x7!2sPantai%20Carnaval%20Ancol!5e0!3m2!1sid!2sid',
  'Istora':                  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.1!2d106.8018!3d-6.2171!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f3f0f0f0f0f0%3A0x8!2sIstora%20Senayan!5e0!3m2!1sid!2sid',
  'JIEXPO':                  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.8!2d106.8558!3d-6.1656!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e6a1d8a8a8a8a8a%3A0x9!2sJIEXPO%20Kemayoran!5e0!3m2!1sid!2sid',
  'Indonesia Arena':         'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.1!2d106.8027!3d-6.2183!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f3e945e34b9d%3A0x5371bf0fdad786a2!2sIndonesia%20Arena!5e0!3m2!1sid!2sid',
};

function getVenueMapEmbed(venue) {
  const key = Object.keys(VENUE_MAPS).find(k => venue.includes(k));
  return key ? VENUE_MAPS[key] : null;
}

function getGoogleMapsUrl(venue, city) {
  return `https://www.google.com/maps/search/${encodeURIComponent(venue + ', ' + city)}`;
}

/* ============================================
   UPDATED renderCards — INCLUDE NEW FEATURES
   ============================================ */
// Patch renderCards to inject countdown + action buttons + price visual
const _originalRenderCards = renderCards;
renderCards = function(list) {
  _originalRenderCards(list);
  // Apply UTM links setiap kali cards di-render ulang
  setTimeout(applyUTMToLinks, 100);
  // Add countdown, action buttons, and price visual to each card after render
  list.forEach(c => {
    const card = document.querySelector(`.concert-card[onclick*="${c.id}"]`);
    if (!card) return;
    const body = card.querySelector('.card-body');
    if (!body) return;

    // Inject countdown before card-price (for upcoming confirmed only)
    const cardPrice = body.querySelector('.card-price');
    if (cardPrice && !isPast(c) && !isRumor(c)) {
      const cdEl = document.createElement('div');
      cdEl.innerHTML = renderCountdown(c);
      body.insertBefore(cdEl.firstElementChild || cdEl, cardPrice);
    }

    // Inject price visual (replace card-price if we have detailed prices)
    if (cardPrice && c.ticketCategories && c.ticketCategories.some(t => t.price.startsWith('Rp'))) {
      const pvHtml = renderPriceVisual(c);
      if (pvHtml) {
        const pvEl = document.createElement('div');
        pvEl.innerHTML = pvHtml;
        cardPrice.replaceWith(pvEl.firstElementChild);
      }
    }

    // Inject action buttons before card-footer
    const cardFooter = body.querySelector('.card-footer');
    if (cardFooter) {
      const wishlisted = isWishlisted(c.id);
      card.classList.toggle('in-wishlist', wishlisted);
      const actionsEl = document.createElement('div');
      actionsEl.className = 'card-actions';
      if (isPast(c)) {
        // Past concert — disable kedua button
        actionsEl.innerHTML = `
          <button class="btn-action" disabled style="opacity:0.35;cursor:not-allowed;">
            🤍 Wishlist
          </button>
          <button class="btn-action" disabled style="opacity:0.35;cursor:not-allowed;">
            🔗 Share
          </button>`;
      } else {
        actionsEl.innerHTML = `
          <button class="btn-action${wishlisted ? ' wishlisted' : ''}"
            onclick="event.stopPropagation();toggleWishlist('${c.id}')">
            ${wishlisted ? '❤️' : '🤍'} ${wishlisted ? 'Wishlisted' : 'Wishlist'}
          </button>
          <button class="btn-action" onclick="event.stopPropagation();openSharePanel('${c.id}')">
            🔗 Share
          </button>`;
      }
      body.insertBefore(actionsEl, cardFooter);
    }
  });
};

/* ============================================
   UPDATED openModal — INCLUDE MAPS + SHARE + PRICE
   ============================================ */
const _originalOpenModal = openModal;
openModal = function(id) {
  _originalOpenModal(id);
  const c = CONCERTS.find(x => x.id === id);
  if (!c) return;

  const mc = document.getElementById('modalContent');
  if (!mc) return;

  // 1. Inject maps after venue detail-box
  const mapEmbed = getVenueMapEmbed(c.venue);
  const mapsUrl  = getGoogleMapsUrl(c.venue, c.city);
  const mapHtml  = `
    <div class="venue-map-wrap">
      ${mapEmbed
        ? `<iframe src="${mapEmbed}" allowfullscreen loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>`
        : `<a href="${mapsUrl}" target="_blank" rel="noopener" class="venue-map-link" style="padding:20px;display:flex;justify-content:center;background:rgba(255,255,255,0.03)">📍 Buka di Google Maps</a>`}
    </div>
    <a href="${mapsUrl}" target="_blank" rel="noopener" class="venue-map-link">
      📍 Buka di Google Maps ↗
    </a>`;

  // Insert map after modal-details
  const modalDetails = mc.querySelector('.modal-details');
  if (modalDetails) {
    const mapEl = document.createElement('div');
    mapEl.innerHTML = mapHtml;
    modalDetails.insertAdjacentElement('afterend', mapEl);
  }

  // isPast & isRumor sudah tersedia di scope ini
  const _isPast  = isPast(c);
  const _isRumor = isRumor(c);

  // 2. Inject share row before modal-actions
  const modalActions = mc.querySelector('.modal-actions');
  if (modalActions) {
    const shareRow = document.createElement('div');
    shareRow.className = 'modal-share-row';
    if (_isPast) {
      shareRow.innerHTML = `
        <button class="btn-action" disabled style="opacity:0.4;cursor:not-allowed;flex:1">❤️ Wishlist</button>
        <button class="btn-action" disabled style="opacity:0.4;cursor:not-allowed;flex:1">🔗 Share</button>`;
    } else {
      const gcUrl = getGoogleCalendarUrl(c);
      shareRow.innerHTML = `
        <button class="btn-action${isWishlisted(c.id) ? ' wishlisted' : ''}"
          onclick="toggleWishlist('${c.id}');this.classList.toggle('wishlisted');this.innerHTML=isWishlisted('${c.id}')?'❤️ Wishlisted':'🤍 Wishlist'">
          ${isWishlisted(c.id) ? '❤️ Wishlisted' : '🤍 Wishlist'}
        </button>
        ${gcUrl ? `<a class="btn-action" href="${gcUrl}" target="_blank" rel="noopener">📅 Google Calendar</a>` : ''}
        <button class="btn-action" onclick="openSharePanel('${c.id}')">
          🔗 Share
        </button>`;
    }
    modalActions.insertAdjacentElement('beforebegin', shareRow);
  }

  // 3. Update URL for deep link
  history.replaceState(null, '', `${window.location.pathname}?concert=${id}`);

  // Going/Interested di-inject oleh features.js (setelah disclaimer)

  // 5. Track concert view click
  try {
    const cl = JSON.parse(localStorage.getItem('cid_views') || '{}');
    cl[id] = (cl[id] || 0) + 1;
    localStorage.setItem('cid_views', JSON.stringify(cl));
  } catch {}
};

// Clean up URL when modal closes
const _origCloseModal = closeModal;
closeModal = function() {
  _origCloseModal();
  history.replaceState(null, '', window.location.pathname);
};

/* ============================================
   AFFILIATE UTM — wrap all ticket URLs
   ============================================ */
function addUTM(url, source = 'concertid', medium = 'referral', campaign = 'konser-indo') {
  if (!url || url === '#' || url.startsWith('https://instagram')) return url;
  try {
    const u = new URL(url);
    u.searchParams.set('utm_source',   source);
    u.searchParams.set('utm_medium',   medium);
    u.searchParams.set('utm_campaign', campaign);
    return u.toString();
  } catch { return url; }
}

// Patch: apply UTM to all ticket links after DOM renders
function applyUTMToLinks() {
  document.querySelectorAll('a.btn-primary[href], a[href*="loket.com"], a[href*="tiket.com"], a[href*="tix.id"]').forEach(a => {
    if (a.dataset.utmApplied) return;
    a.href = addUTM(a.href);
    a.dataset.utmApplied = '1';
  });
}

/* ============================================
   SEO — JSON-LD Event Schema Injection
   ============================================ */
function injectEventSchemas() {
  const BASE_URL = 'https://www.list-concert-tour.web.id';

  // Helper: build ISO datetime string dari rawDate + time string "19:00 WIB"
  function toISODateTime(date, timeStr) {
    if (!date || isNaN(date.getTime())) return null;
    const d = date.toISOString().split('T')[0]; // YYYY-MM-DD
    if (!timeStr || timeStr === 'TBA') return d;
    // Extract "HH:MM" dari "19:00 WIB" / "19.00 WIB" / "19:00"
    const m = timeStr.match(/(\d{1,2})[:.h](\d{2})/);
    if (!m) return d;
    const hh = m[1].padStart(2, '0');
    const mm = m[2];
    // WIB = UTC+7 → offset +07:00
    return `${d}T${hh}:${mm}:00+07:00`;
  }

  // Helper: endDate = startDate + (jumlah hari - 1) + end time (estimasi +3 jam)
  function endDateTime(endDate, timeStr) {
    const start = toISODateTime(endDate, timeStr);
    if (!start || !start.includes('T')) return endDate.toISOString().split('T')[0];
    // Tambah 3 jam untuk estimasi durasi konser
    const endDt = new Date(endDate);
    const m = timeStr && timeStr.match(/(\d{1,2})[:.h](\d{2})/);
    if (m) {
      endDt.setHours(parseInt(m[1]) + 3, parseInt(m[2]));
      const d = endDate.toISOString().split('T')[0];
      const hh = String(endDt.getHours()).padStart(2, '0');
      const mm = String(endDt.getMinutes()).padStart(2, '0');
      return `${d}T${hh}:${mm}:00+07:00`;
    }
    return endDate.toISOString().split('T')[0];
  }

  // Map eventStatus ke full schema.org URL
  // NB: schema.org/Google eventStatus enum hanya: EventScheduled, EventCancelled,
  // EventMovedOnline, EventPostponed, EventRescheduled. "EventEnded" TIDAK valid —
  // Google otomatis tahu event sudah lewat dari startDate/endDate.
  function eventStatusUrl(c) {
    if (c.confirmStatus === 'cancelled') return 'https://schema.org/EventCancelled';
    if (c.confirmStatus === 'postponed') return 'https://schema.org/EventPostponed';
    return 'https://schema.org/EventScheduled';
  }

  // Build performer array — MusicGroup untuk artis utama, Person untuk support act
  function buildPerformers(c) {
    const performers = [];
    // Helper: normalize string untuk perbandingan
    function normalize(s) { return (s || '').toLowerCase().trim().replace(/\s+/g, ' '); }
    // Artis utama selalu MusicGroup
    performers.push({ '@type': 'MusicGroup', 'name': c.artist });
    // Lineup tambahan (support acts) jika ada
    if (c.lineup && c.lineup.length > 0) {
      c.lineup.forEach(a => {
        if (normalize(a) !== normalize(c.artist)) {
          performers.push({ '@type': 'MusicGroup', 'name': a });
        }
      });
    }
    return performers;
  }

  // Build image array
  function buildImage(c) {
    const imgPath = ARTIST_IMAGES[c.id];
    const img = imgPath
      ? BASE_URL + '/images/' + c.id + '.jpeg'
      : BASE_URL + '/og-image.png';
    return [img];
  }

  // Create schema array untuk semua concerts
  const schemas = CONCERTS.map(c => {
    const startISO = toISODateTime(c.rawDate, c.time);
    const endISO   = endDateTime(lastDay(c), c.time);

    const schema = {
      '@context': 'https://schema.org',
      '@type': 'Event',
      'name': c.artist + (c.tour && c.tour !== c.artist ? ' — ' + c.tour : ''),
      'description': c.description || (c.artist + ' live in Indonesia'),
      'image': buildImage(c),
      // Stable @id + a path-rooted url. Without the slash the URL was
      // "…web.id?concert=x", which Google normalizes away from the canonical.
      '@id': BASE_URL + '/?concert=' + c.id,
      'url': BASE_URL + '/?concert=' + c.id,
      'startDate': startISO,
      'endDate': endISO,
      'eventStatus': eventStatusUrl(c),
      'eventAttendanceMode': 'https://schema.org/OfflineEventAttendanceMode',
      'location': {
        '@type': 'Place',
        'name': c.venue,
        'address': {
          '@type': 'PostalAddress',
          'addressLocality': c.city ? c.city.split(',')[0].trim() : 'Jakarta',
          'addressRegion': c.city ? (c.city.split(',')[1] || '').trim() : 'DKI Jakarta',
          'addressCountry': 'ID'
        }
      },
      'organizer': {
        '@type': 'Organization',
        'name': c.promotor || 'TBA',
        'url': c.promotorUrl || c.ticketUrl || 'https://www.list-concert-tour.web.id'
      },
      'performer': buildPerformers(c),
    };

    // Offers is a required field, so it is always emitted — a concert with no
    // ticketUrl yet falls back to its own deep link rather than dropping the key.
    {
      const offerUrl = (c.ticketUrl && c.ticketUrl !== '#' && c.ticketUrl.startsWith('http')) ? c.ticketUrl : BASE_URL + '/?concert=' + c.id;
      const availability = isPast(c)
        ? 'https://schema.org/SoldOut'
        : (c.priceMin > 0 ? 'https://schema.org/InStock' : 'https://schema.org/PreOrder');
      const validFrom = c.rawDate ? new Date(c.rawDate.getTime() - 30*24*60*60*1000).toISOString().split('T')[0] : '2025-01-01';
      const defaultOffer = [{
        '@type': 'Offer',
        'url': offerUrl,
        'availability': availability,
        'price': c.priceMin || 0,
        'priceCurrency': 'IDR',
        'validFrom': validFrom
      }];

      if (c.ticketCategories && c.ticketCategories.length > 1) {
        const filtered = c.ticketCategories
          .filter(t => t.price && t.price.includes('Rp'))
          .map(t => {
            const tPrice = parseInt((t.price || '').replace(/[^0-9]/g, ''));
            return {
              '@type': 'Offer',
              'name': t.name,
              'url': offerUrl,
              'price': tPrice || 0,
              'priceCurrency': 'IDR',
              'availability': availability,
              'validFrom': validFrom
            };
          });
        schema['offers'] = filtered.length > 0 ? filtered : defaultOffer;
      } else {
        schema['offers'] = defaultOffer;
      }
    }

    return schema;
  });

  // Inject sebagai CollectionPage yang wraps semua Event schemas
  const script = document.createElement('script');
  script.type = 'application/ld+json';
  script.innerHTML = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    'name': 'ConcertID — Jadwal Konser Internasional di Indonesia',
    'description': 'Jadwal lengkap konser musisi internasional di Indonesia 2025–2027',
    'url': BASE_URL,
    'hasPart': schemas
  });
  document.head.appendChild(script);
}

/* ============================================
   INIT
   ============================================ */
document.addEventListener('DOMContentLoaded', () => {
  try { injectEventSchemas(); } catch(e) { console.warn('[ConcertID] injectEventSchemas error:', e); }
  updateStats();
  updateWishlistCount();
  applyFilters();
  renderHighlights();
  handleDeepLink();
  // Apply UTM after first render
  setTimeout(applyUTMToLinks, 300);
});



/* ============================================
   FITUR — LIGHT / DARK MODE TOGGLE
   Preferensi disimpan di localStorage.
   Default: dark mode.
   Key: 'concertid_theme' → 'light' | 'dark'
   ============================================ */
(function initTheme() {
  const STORAGE_KEY = 'concertid_theme';
  const html        = document.documentElement;
  const btn         = document.getElementById('themeToggle');
  const icon        = document.getElementById('themeIcon');

  /* Tentukan tema awal:
     1. Pakai preferensi tersimpan jika ada
     2. Fallback ke sistem OS (prefers-color-scheme)
     3. Default: dark */
  function getSavedTheme() {
    try { return localStorage.getItem(STORAGE_KEY); } catch { return null; }
  }
  function getSystemTheme() {
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches
      ? 'light' : 'dark';
  }

  let currentTheme = getSavedTheme() || getSystemTheme();

  function applyTheme(theme) {
    if (theme === 'light') {
      html.classList.add('light');
      if (icon) icon.textContent = '☀️';
      if (btn)  btn.setAttribute('title', 'Ganti ke Dark Mode');
    } else {
      html.classList.remove('light');
      if (icon) icon.textContent = '🌙';
      if (btn)  btn.setAttribute('title', 'Ganti ke Light Mode');
    }
    currentTheme = theme;
  }

  function toggleTheme() {
    const next = currentTheme === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    try { localStorage.setItem(STORAGE_KEY, next); } catch {}
    showToast(
      next === 'light' ? '☀️ Light mode aktif' : '🌙 Dark mode aktif',
      'info',
      2000
    );
  }

  /* Terapkan tema sebelum render agar tidak flash */
  applyTheme(currentTheme);

  /* Pasang event listener tombol */
  if (btn) btn.addEventListener('click', toggleTheme);

  /* Ikuti perubahan preferensi sistem secara real-time
     (hanya berlaku jika user belum pernah set manual) */
  try {
    window.matchMedia('(prefers-color-scheme: light)')
      .addEventListener('change', e => {
        if (!getSavedTheme()) applyTheme(e.matches ? 'light' : 'dark');
      });
  } catch {}
})();



/* ============================================================
   FEATURE: SOCIAL PROOF GOING COUNT ON CARDS
   Fetch all vote counts in one call, then inject going badges
   ============================================================ */
(function initGoingCountOnCards() {
  const KEY_GOING = 'cid_going';

  async function fetchAllCounts() {
    try {
      const rows = await DB.select('concert_votes', 'select=concert_id,type');
      const agg  = {};
      for (const r of rows) {
        if (!agg[r.concert_id]) agg[r.concert_id] = { going: 0, interested: 0 };
        if (r.type === 'going')      agg[r.concert_id].going++;
        if (r.type === 'interested') agg[r.concert_id].interested++;
      }
      return agg;
    } catch {
      // fallback localStorage
      try {
        const g  = JSON.parse(localStorage.getItem(KEY_GOING) || '{}');
        const agg = {};
        for (const [id, cnt] of Object.entries(g)) {
          agg[id] = { going: cnt, interested: 0 };
        }
        return agg;
      } catch { return {}; }
    }
  }

  function fmtCount(n) { return n >= 1000 ? (n / 1000).toFixed(1).replace('.0', '') + 'k' : String(n); }

  function injectGoingBadges(counts) {
    CONCERTS.forEach(c => {
      const cnt = counts[c.id];
      if (!cnt || cnt.going < 1) return;
      const card = document.querySelector(`.concert-card[onclick*="${c.id}"]`);
      if (!card) return;
      // Cek apakah badge sudah ada
      if (card.querySelector('.going-count-badge')) return;
      // Overlay absolute di card-header agar injeksi async tidak menggeser layout (CLS)
      const header = card.querySelector('.card-header');
      if (!header) return;
      const badge = document.createElement('div');
      badge.className = 'going-count-badge';
      badge.innerHTML = `🎟️ <strong>${fmtCount(cnt.going)}</strong> going`;
      header.appendChild(badge);
    });
  }

  // Patch renderCards untuk inject setelah render
  const _orig = renderCards;
  renderCards = function(list) {
    _orig(list);
    setTimeout(async () => {
      const counts = await fetchAllCounts();
      injectGoingBadges(counts);
    }, 600);
  };

  // Inject ke cards yang sudah ada saat load
  document.addEventListener('DOMContentLoaded', () => {
    setTimeout(async () => {
      const counts = await fetchAllCounts();
      injectGoingBadges(counts);
    }, 1000);
  });
})();

/* ============================================================
   FEATURE: VENUE SEAT MAP — inject ke modal
   ============================================================ */
const VENUE_SEAT_MAPS = {
  'Gelora Bung Karno (GBK) Utama': {
    desc: 'Stadion terbesar Indonesia. Kapasitas ~80.000. Panggung di area lapangan tengah.',
    categories: [
      { name: 'Pit / Floor GA', color: '#ef4444', tips: 'Area terdekat panggung, standing only. Datang 3 jam lebih awal.' },
      { name: 'CAT 1 / Tribune A', color: '#f97316', tips: 'Tribune paling depan. Sisi tengah lebih baik dari pojok.' },
      { name: 'CAT 2 / Tribune B', color: '#eab308', tips: 'Tribune tengah — balance antara jarak & view.' },
      { name: 'CAT 3 / Tribune C', color: '#22c55e', tips: 'Tribune belakang. Bawa binoculars.' },
      { name: 'CAT 4 / Tribune D', color: '#3b82f6', tips: 'Budget-friendly. Layar LED terlihat jelas.' },
      { name: 'VIP', color: '#a855f7', tips: 'Area premium. Termasuk akses soundcheck & merch.' },
    ],
    tips: ['🚍 TransJakarta halte GBK / Polda Metro', '🅿️ Parkir terbatas — sangat disarankan naik transportasi umum', '💧 Bawa minum, antrean minuman panjang', '🎒 Tas max 30x30cm'],
    mapsUrl: 'https://maps.google.com/?q=Stadion+Utama+GBK+Senayan+Jakarta',
  },
  'Indonesia Arena, GBK': {
    desc: 'Indoor arena kapasitas 16.000. Akustik excellent untuk konser indoor.',
    categories: [
      { name: 'Floor GA', color: '#ef4444', tips: 'Area depan panggung, standing. Antri dari pagi untuk posisi depan.' },
      { name: 'CAT 1', color: '#f97316', tips: 'Tribune bawah. Section C,D,E (tengah) terbaik.' },
      { name: 'CAT 2', color: '#eab308', tips: 'Tribune bawah sisi kiri-kanan. Hindari section pojok.' },
      { name: 'CAT 3', color: '#22c55e', tips: 'Tribune atas — perfect untuk lihat koreografi!' },
      { name: 'VIP', color: '#a855f7', tips: 'Kursi premium. Biasanya termasuk lounge & merch.' },
    ],
    tips: ['🚍 TransJakarta halte GBK, jalan ~5 menit', '🎒 Strict bag policy — max 30x20cm', '🍔 Food court di dalam arena'],
    mapsUrl: 'https://maps.google.com/?q=Indonesia+Arena+Senayan+Jakarta',
  },
  'Jakarta International Stadium (JIS)': {
    desc: 'Stadion modern berkapasitas 82.000. Atap retractable. Fasilitas terbaik di Indonesia.',
    categories: [
      { name: 'Festival / Pit', color: '#ef4444', tips: 'Lapangan tengah, standing. Paling depan — datang lebih awal.' },
      { name: 'Tribune A / VIP', color: '#a855f7', tips: 'Tribune depan premium. Row 1-10 optimal.' },
      { name: 'Tribune B', color: '#f97316', tips: 'Tribune tengah. Section M,N,O (tengah) terbaik.' },
      { name: 'Tribune C/D', color: '#eab308', tips: 'Tribune belakang/atas. Budget-friendly, layar HD terlihat jelas.' },
    ],
    tips: ['🚌 Bus JIS dari Kemayoran / Pulogadung', '🚫 Tidak ada MRT/LRT dekat — naik shuttle bus', '⛅ Outdoor dengan atap retractable — cek cuaca'],
    mapsUrl: 'https://maps.google.com/?q=Jakarta+International+Stadium',
  },
  'ICE BSD City': {
    desc: 'Convention center terbesar Asia Tenggara. Multi-hall, kapasitas hingga 50.000.',
    categories: [
      { name: 'Floor GA', color: '#ef4444', tips: 'Area depan panggung, standing.' },
      { name: 'VIP', color: '#a855f7', tips: 'Area premium dengan kursi.' },
      { name: 'Tribune', color: '#eab308', tips: 'Tribune samping/belakang. View panoramik.' },
    ],
    tips: ['🚗 Via Tol BSD Exit, Jl. BSD Raya Utama', '🅿️ Parkir luas tapi bisa padat — datang 2 jam lebih awal', '🌡️ Indoor dengan AC — bawa jaket tipis'],
    mapsUrl: 'https://maps.google.com/?q=ICE+BSD+City+Tangerang',
  },
  'Pantai Carnaval Ancol': {
    desc: 'Venue outdoor tepi laut. Nuansa festival unik. Kapasitas 30.000+.',
    categories: [
      { name: 'Festival GA', color: '#ef4444', tips: 'Area depan panggung. Angin laut bisa kencang.' },
      { name: 'VIP Festival', color: '#a855f7', tips: 'Elevated platform. Bar VIP.' },
    ],
    tips: ['🚌 TransJakarta halte Ancol', '🌊 Venue tepi laut — bawa jaket tipis', '🎒 Bawa jas hujan untuk outdoor festival'],
    mapsUrl: 'https://maps.google.com/?q=Pantai+Carnaval+Ancol+Jakarta',
  },
};

function getSeatMapForVenue(venueName) {
  if (VENUE_SEAT_MAPS[venueName]) return VENUE_SEAT_MAPS[venueName];
  for (const [key, val] of Object.entries(VENUE_SEAT_MAPS)) {
    if (venueName.toLowerCase().includes(key.toLowerCase().split(' ')[0])) return val;
  }
  return null;
}

function renderSeatMapHtml(concert) {
  const sm = getSeatMapForVenue(concert.venue);
  if (!sm) return `<div class="seat-map-section"><p class="seat-map-na">🗺️ Denah venue belum tersedia untuk ${concert.venue}</p></div>`;
  return `
    <div class="seat-map-section">
      <h4>🗺️ Denah & Tips Venue</h4>
      <p class="seat-map-desc">${sm.desc}</p>
      <div class="seat-categories">
        ${sm.categories.map(cat => `
          <div class="seat-cat-row">
            <span class="seat-dot" style="background:${cat.color}"></span>
            <div>
              <strong style="color:${cat.color}">${cat.name}</strong>
              <span class="seat-cat-tips">💡 ${cat.tips}</span>
            </div>
          </div>
        `).join('')}
      </div>
      <div class="seat-tips">
        <strong>Tips:</strong>
        ${sm.tips.map(t => `<div>${t}</div>`).join('')}
      </div>
      <a href="${sm.mapsUrl}" target="_blank" rel="noopener" class="btn-maps-sm">📍 Buka di Google Maps</a>
    </div>`;
}

/* ============================================================
   FEATURE: CONCERT PLAYLIST AUTO-GENERATE
   Add "Pre-Concert Playlist" button to modal
   ============================================================ */
function renderPlaylistHtml(concert) {
  const spotifyArtistId = typeof SpotifyIntegration !== 'undefined'
    ? SpotifyIntegration.getSpotifyId(concert.id)
    : null;
  const searchQuery = encodeURIComponent(concert.artist + ' playlist');
  const playlistUrl = spotifyArtistId
    ? `https://open.spotify.com/artist/${spotifyArtistId}/discography/album`
    : `https://open.spotify.com/search/${searchQuery}`;
  return `
    <div class="playlist-section">
      <h4>🎵 Pre-Concert Playlist</h4>
      <p>Warm-up sebelum konser dengan lagu-lagu ${concert.artist}!</p>
      <a href="${playlistUrl}" target="_blank" rel="noopener" class="btn-spotify-playlist">
        <svg viewBox="0 0 24 24" fill="#1DB954" width="18" height="18"><path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"/></svg>
        Buka Playlist di Spotify
      </a>
    </div>`;
}

/* ============================================================
   FEATURE: INJECT SEAT MAP + PLAYLIST KE MODAL
   Patch openModal untuk tambah seat map & playlist section
   ============================================================ */
(function patchModalWithNewFeatures() {
  if (typeof openModal === 'undefined') return;
  const _origModal = openModal;

  window.openModal = function(id) {
    _origModal(id);
    const c = CONCERTS.find(x => x.id === id);
    if (!c) return;

    setTimeout(() => {
      const mc = document.getElementById('modalContent');
      if (!mc) return;

      // Inject Seat Map setelah maps section
      if (!mc.querySelector('.seat-map-section')) {
        const venueMapWrap = mc.querySelector('.venue-map-wrap');
        const seatEl = document.createElement('div');
        seatEl.innerHTML = renderSeatMapHtml(c);
        // .venue-map-wrap bukan anak langsung #modalContent, jadi pakai after() (bukan mc.insertBefore)
        if (venueMapWrap) venueMapWrap.after(seatEl.firstElementChild || seatEl);
      }

      // Inject Playlist setelah Spotify section
      if (!mc.querySelector('.playlist-section')) {
        const spotifySection = mc.querySelector('.spotify-section');
        const playlistEl = document.createElement('div');
        playlistEl.innerHTML = renderPlaylistHtml(c);
        if (spotifySection && spotifySection.nextSibling) {
          mc.insertBefore(playlistEl.firstElementChild || playlistEl, spotifySection.nextSibling);
        } else if (spotifySection) {
          spotifySection.after(playlistEl.firstElementChild || playlistEl);
        } else {
          mc.appendChild(playlistEl.firstElementChild || playlistEl);
        }
      }
    }, 200);
  };
  openModal = window.openModal;
})();
