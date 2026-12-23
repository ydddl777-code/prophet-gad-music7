export const CHANNELS = [
  {
    id: 'english',
    name: 'Prophet Gad — English',
    language: 'English',
    url: 'https://www.youtube.com/@ProphetGad',
  },
  {
    id: 'spanish',
    name: 'Profeta Gad — Spanish',
    language: 'Spanish',
    url: 'https://www.youtube.com/@ProfetaGad',
  },
  {
    id: 'creole',
    name: 'Pwofèt Gad — Haitian Creole',
    language: 'Haitian Creole',
    url: 'https://www.youtube.com/@PwofetGad',
  },
];

export const PLAYLIST_GROUPS = [
  {
    title: 'Worship and Hymns',
    note: 'Peaceful music for prayer and rest',
    playlists: [
      { title: 'Peaceful Hymns for Prayer & Rest', language: 'English', id: 'PLX0rTr1xnmfs' },
      { title: 'Prophet Gad — Peaceful Prayer & Sleep Music', language: 'English', id: 'PLKqtk1zbG8TE' },
      { title: 'Mizik Adore', language: 'Haitian Creole', id: 'PLZzlg1LUojA4' },
      { title: 'Christian Hymns', language: 'Haitian Creole', id: 'PLaPXPzSFU8A4' },
      { title: 'Christian Hymns, set 2', language: 'Haitian Creole', id: 'PLNL1qm_5hZwM' },
    ],
  },
  {
    title: 'Live in Concert',
    note: 'Full concert music videos',
    playlists: [
      { title: 'Prophet Gad Live in Concert — Music Videos', language: 'English', id: 'PLb94JDdNWkNs' },
      { title: 'En Vivo en Concierto — Videos Musicales', language: 'Spanish', id: 'PLCbtUrUr6CDI' },
      { title: 'An Dirkèk nan Konsè — Videyo Mizik', language: 'Haitian Creole', id: 'PLXlWeCOerU4k' },
    ],
  },
  {
    title: 'Cinematic Music Videos',
    note: 'Conceptual, film-style videos',
    playlists: [
      { title: 'Epic Cinematic Conceptual Music Videos', language: 'English', id: 'PLKwuURxm9z_s' },
    ],
  },
  {
    title: 'Bachata and Love Songs',
    note: 'Romantic bachata in three languages',
    playlists: [
      { title: 'Romantic Bachata', language: 'English', id: 'PLHf6IYIWaxPU' },
      { title: 'Bachata Romántica', language: 'Spanish', id: 'PLLFiGqoxjoGY' },
      { title: 'Bachata en inglés', language: 'Spanish', id: 'PLT64eTuqL2Oo' },
      { title: 'Chante Lanmou', language: 'Haitian Creole', id: 'PLZBQn7-RWbNI' },
    ],
  },
  {
    title: 'All Songs',
    note: 'The complete song collection',
    playlists: [
      { title: 'Prophet Gad Music', language: 'Spanish', id: 'PLUKUueYq40YQ' },
      { title: 'Prophet Gad Music, set 2', language: 'Spanish', id: 'PLXHaTpL-jaJE' },
    ],
  },
];

export const playlistUrl = (id) => `https://www.youtube.com/playlist?list=${id}`;