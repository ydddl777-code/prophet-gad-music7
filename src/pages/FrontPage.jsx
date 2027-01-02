import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { base44 } from '@/api/base44Client';
import { BackButtons, BrandBanner, SiteLinks, leaveFrontPage } from '../components/SiteFrame';
import { SINGERS, KINDS, SUPPORT_URL } from '../components/music/catalogData';

const ARIAL = "Arial, 'Helvetica Neue', Helvetica, sans-serif";

// One small box, like the Explore boxes on prophetgad.com. YouTube opens in a
// new tab, so this page stays open behind it.
const Box = ({ title, note, url }) => (
  <a
    href={url}
    target="_blank"
    rel="noopener noreferrer"
    className="flex items-center justify-between gap-3 rounded-xl border border-[#d5dccf] bg-white px-5 py-4 text-left transition hover:border-[#4f7a5e] hover:bg-[#f4f7f1]"
  >
    <span>
      <span className="block text-xl font-bold leading-snug text-[#2f4a3a]">{title}</span>
      <span className="mt-1 block text-lg leading-snug text-[#3a5c47]">{note}</span>
    </span>
    <span aria-hidden="true" className="text-2xl text-[#4f7a5e]">&rarr;</span>
  </a>
);

// The white frame that holds the boxes.
const Frame = React.forwardRef(({ title, children }, ref) => (
  <section
    ref={ref}
    className="mx-auto mt-14 w-full scroll-mt-6 rounded-2xl border border-[#dfe3d4] bg-white px-4 pb-6 pt-7 sm:px-7"
    style={{ maxWidth: 1040, boxShadow: '0 10px 24px rgba(47,74,58,0.14)' }}
  >
    <h2 className="text-center text-3xl font-bold text-[#2f4a3a]">{title}</h2>
    {children}
  </section>
));
Frame.displayName = 'Frame';

const Grid = ({ children }) => (
  <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-3">{children}</div>
);

// The whole music site for visitors, on one page: the banner, the three
// pictures, and the songs on the three YouTube channels sorted by kind.
export default function FrontPage() {
  const [open, setOpen] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const songs = useRef(null);
  const singer = SINGERS.find((s) => s.id === open);

  useEffect(() => {
    base44.auth.me()
      .then((user) => setIsAdmin(user?.role === 'admin'))
      .catch(() => setIsAdmin(false));
  }, []);

  useEffect(() => {
    if (open && songs.current) {
      songs.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [open]);

  return (
    <div
      className="flex min-h-screen flex-col"
      style={{ fontFamily: ARIAL, background: 'linear-gradient(180deg, #f4f7f1 0%, #ffffff 100%)' }}
    >
      <BackButtons onBack={leaveFrontPage} />
      <BrandBanner
        under="Music Catalog"
        tagline="Praise him with the psaltery and harp. Psalm 150:3"
        long
        picture="/images/meadow-banner.jpg"
      />

      <main className="mx-auto w-full flex-1 px-5 pb-16 pt-12" style={{ maxWidth: 1180 }}>
        <div className="mx-auto grid grid-cols-1 justify-items-center gap-12 md:grid-cols-3 md:gap-10" style={{ maxWidth: 1040 }}>
          {SINGERS.map(({ id, label, name, button, image }) => (
            <div key={id} className="w-full text-center" style={{ maxWidth: 320 }}>
              <img
                src={image}
                alt={id === 'duets' ? 'AI Avatars Prophet Gad and Prophetess Huldah' : `AI Avatar ${name}`}
                draggable={false}
                className="block w-full rounded-2xl object-cover object-top"
                style={{ aspectRatio: '720 / 806', boxShadow: '0 3px 12px rgba(47,74,58,0.22)' }}
              />
              <p className="mt-4 text-xl font-bold leading-tight text-[#4f7a5e]">{label}</p>
              <p className="mt-1 whitespace-nowrap text-[28px] font-bold leading-tight text-[#2f4a3a]">{name}</p>
              <button
                type="button"
                aria-expanded={open === id}
                onClick={() => setOpen((now) => (now === id ? null : id))}
                className="mt-4 rounded-full px-8 py-4 text-xl font-bold text-white transition hover:brightness-110"
                style={{ background: '#4f7a5e', boxShadow: '0 4px 14px rgba(47,74,58,0.25)' }}
              >
                {button}
              </button>
            </div>
          ))}
        </div>

        {singer && (
          <Frame ref={songs} title={singer.name}>
            <Grid>
              {singer.songs.map((song) => <Box key={song.url} {...song} />)}
            </Grid>
          </Frame>
        )}

        <Frame title="Songs by kind">
          {KINDS.map(({ title, boxes }) => (
            <div key={title} className="mt-8 first-of-type:mt-6">
              <h3 className="text-2xl font-bold text-[#4f7a5e]">{title}</h3>
              <Grid>
                {boxes.map((box) => <Box key={box.url} {...box} />)}
              </Grid>
            </div>
          ))}
        </Frame>

        <p className="mt-14 text-center">
          <a
            href={SUPPORT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block rounded-full px-12 py-5 text-2xl font-bold text-white transition hover:brightness-110"
            style={{ background: '#4f7a5e', boxShadow: '0 4px 14px rgba(47,74,58,0.30)' }}
          >
            Support the Outreach
          </a>
        </p>

        <div className="mt-14">
          <SiteLinks here="Music Catalog" />
        </div>
      </main>

      <footer
        className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 border-t border-[#dfe3d4] px-4 pb-8 pt-6 text-lg text-[#3a5c47]"
      >
        {/* Only the owner sees the way into the big catalog. */}
        {isAdmin && (
          <>
            <Link to="/Listen" className="font-bold text-[#2f4a3a] underline underline-offset-4">My catalog</Link>
            <span aria-hidden="true">&middot;</span>
          </>
        )}
        <span>&copy; {new Date().getFullYear()} Remnant Seed Labs LLC</span>
      </footer>
    </div>
  );
}
