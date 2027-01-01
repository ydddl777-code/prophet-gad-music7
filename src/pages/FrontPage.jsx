import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { base44 } from '@/api/base44Client';
import { BrandBanner } from '../components/BrandBanner';

const AVATARS = [
  { name: 'Prophet Gad', image: '/images/gad-avatar.jpg' },
  { name: 'Prophetess Huldah', image: '/images/huldah-avatar.jpg' },
];

// Front of the music site. It follows the other Remnant Seed Labs front pages:
// the meadow banner, one main button, the two avatars and a short last line.
// Everything to listen to lives one press away, on the Listen page.
export default function FrontPage() {
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    base44.auth.me()
      .then(user => setIsAdmin(user?.role === 'admin'))
      .catch(() => setIsAdmin(false));
  }, []);

  const last = [
    { label: 'E-Books', to: '/EbookStore' },
    // Song playlists are still being prepared for visitors, so only the owner sees them here.
    ...(isAdmin ? [{ label: 'My playlists', to: '/Playlists' }, { label: 'My catalog', to: '/Listen' }] : []),
  ];

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ fontFamily: "Arial, 'Helvetica Neue', Helvetica, sans-serif", background: '#f9fbf7' }}
    >
      <BrandBanner
        appName="Prophet Gad Music"
        tagline="Songs for the remnant."
        nameSize="5.7vw"
        nameSizePhone="14vw"
      />

      <main className="flex flex-1 flex-col items-center mx-auto w-full px-5 pt-11 pb-14" style={{ maxWidth: 1100 }}>
        <Link
          to="/Listen"
          className="rounded-full font-bold text-white transition-colors bg-[#4f7a5e] hover:bg-[#426a50]"
          style={{ fontSize: 28, lineHeight: 1.2, padding: '20px 54px', boxShadow: '0 4px 14px rgba(47,74,58,0.30)' }}
        >
          Hear the Music
        </Link>
        <p className="text-center text-[#2f4a3a]" style={{ margin: '22px 0 0', fontSize: 22, lineHeight: 1.45 }}>
          Free to hear, in three languages.
        </p>

        <div className="flex flex-wrap justify-center w-full" style={{ columnGap: 130, rowGap: 48, marginTop: 52 }}>
          {AVATARS.map(({ name, image }) => (
            <div key={name} className="text-center" style={{ flex: '0 1 320px', minWidth: 0 }}>
              <img
                src={image}
                alt={`AI Avatar ${name}`}
                draggable={false}
                className="block w-full object-cover object-top rounded-3xl"
                style={{ aspectRatio: '720 / 806', boxShadow: '0 3px 12px rgba(47,74,58,0.22)' }}
              />
              <p className="font-bold text-[#4f7a5e]" style={{ margin: '18px 0 0', fontSize: 22, lineHeight: 1.2 }}>
                AI Avatar
              </p>
              <p className="font-bold text-[#2f4a3a]" style={{ margin: '2px 0 0', fontSize: 32, lineHeight: 1.2 }}>
                {name}
              </p>
            </div>
          ))}
        </div>
      </main>

      <footer
        className="flex flex-wrap items-center justify-center text-[#3a5c47]"
        style={{ borderTop: '1px solid #dfe3d4', padding: '24px 16px 30px', fontSize: 17, columnGap: 14, rowGap: 8 }}
      >
        {last.map(({ label, to }) => (
          <React.Fragment key={label}>
            <Link to={to} className="font-bold text-[#2f4a3a] underline" style={{ textUnderlineOffset: 4 }}>{label}</Link>
            <span aria-hidden="true">&middot;</span>
          </React.Fragment>
        ))}
        <span>&copy; {new Date().getFullYear()} Remnant Seed Labs LLC</span>
      </footer>
    </div>
  );
}
