// Everything on the public music page. Only what is on the three YouTube channels.
const video = (id) => `https://www.youtube.com/watch?v=${id}`;
const list = (id) => `https://www.youtube.com/playlist?list=${id}`;

// Taken from the titles on YouTube: a song is listed under the name or names in its own title.
export const SINGERS = [
  {
    id: 'gad',
    label: 'AI Avatar',
    name: 'Prophet Gad',
    button: 'Hear Gad',
    image: '/images/gad-avatar.jpg',
    songs: [
      { title: 'Trust and Obey', note: 'Music video', url: video('BfIdQQZpH2E') },
      { title: 'Heavenly Father Remix', note: 'Music video', url: video('5lork8c3LWc') },
      { title: 'The Temple Above', note: 'Music video', url: video('d3bkL5SU3ic') },
      { title: 'To the Father', note: 'Gospel reggae, in concert', url: video('GQE_PXnMpR0') },
      { title: 'As Enoch Walked', note: 'Music video', url: video('q9bUkzDM884') },
      { title: 'The Mantle', note: 'Music video', url: video('i2TFyVRJXkw') },
    ],
  },
  {
    id: 'huldah',
    label: 'AI Avatar',
    name: 'Prophetess Huldah',
    button: 'Hear Huldah',
    image: '/images/huldah-avatar.jpg',
    songs: [
      { title: 'Rivers of Peace', note: 'Song', url: video('4jUTXLllNbs') },
      { title: 'My Life in Service Free', note: 'In concert', url: video('oP2gdRu4SjE') },
      { title: 'Lead Me to Calvary', note: 'Music video', url: video('MM6oKDt17yk') },
      { title: 'Evening Rest', note: 'Music video', url: video('0j0Ag-_v8T8') },
      { title: "We'll Dance While It's Day", note: 'Song', url: video('svpoNgE9Rjc') },
    ],
  },
  {
    id: 'duets',
    label: 'Gad and Huldah',
    name: 'Duets',
    button: 'Hear the Duets',
    image: '/images/gad-huldah-avatars.jpg',
    songs: [
      { title: 'King of My Life', note: 'Music video', url: video('Ro8d6qgLRCs') },
      { title: 'O God, Our Help in Ages Past', note: 'Worship music video', url: video('DA9YwiBZsXw') },
      { title: 'Hear Our Prayer, O Lord', note: 'Side A and Side B', url: video('9qzSef3ohX0') },
      { title: 'Our Heavenly Father Reigns', note: 'Side A and Side B', url: video('CxMop3vcoy8') },
      { title: 'Many Mansions There', note: 'Sides A, B and C', url: video('xSW8-Mn2t78') },
      { title: 'Thank You, Father', note: 'Side A and Side B', url: video('KPLLLP0Gdbc') },
    ],
  },
];

export const KINDS = [
  {
    title: 'Hymns',
    boxes: [
      { title: 'English', note: 'Hymns for prayer and rest', url: list('PLX0rTr1xnmfs') },
      { title: 'Haitian Creole', note: 'Mizik Adore', url: list('PLZzlg1LUojA4') },
      { title: 'Haitian Creole', note: 'Christian Hymns', url: list('PLaPXPzSFU8A4') },
    ],
  },
  {
    title: 'Music videos',
    boxes: [
      { title: 'English', note: 'Live in Concert', url: list('PLb94JDdNWkNs') },
      { title: 'Spanish', note: 'En Vivo en Concierto', url: list('PLCbtUrUr6CDI') },
      { title: 'Haitian Creole', note: 'An Dirèk nan Konsè', url: list('PLXlWeCOerU4k') },
    ],
  },
  {
    title: 'Bachata and love songs',
    boxes: [
      { title: 'English', note: 'Romantic bachata', url: list('PLHf6IYIWaxPU') },
      { title: 'Spanish', note: 'Bachata Romántica', url: list('PLLFiGqoxjoGY') },
      { title: 'Haitian Creole', note: 'Chante Lanmou', url: list('PLZBQn7-RWbNI') },
    ],
  },
  {
    title: 'All songs',
    boxes: [
      { title: 'English', note: 'The whole channel', url: 'https://www.youtube.com/@ProphetGad/videos' },
      { title: 'Spanish', note: 'The whole channel', url: 'https://www.youtube.com/@ProfetaGad/videos' },
      { title: 'Haitian Creole', note: 'The whole channel', url: 'https://www.youtube.com/@PwofetGad/videos' },
    ],
  },
];

// His own Square page, made December 31.
export const SUPPORT_URL = 'https://square.link/u/CBQCQPfp';
