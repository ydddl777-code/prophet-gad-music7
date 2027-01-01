import React from 'react';
import { Link } from 'react-router-dom';
import { PlayerProvider, usePlayer } from './components/music/PlayerContext';
import MusicPlayer from './components/music/MusicPlayer';
import NavArrow from './components/NavArrow';
import PageNav from './components/PageNav';
import Footer from './components/Footer';

function LayoutContent({ children, currentPageName }) {
  const { currentTrack } = usePlayer();
  const isFront = currentPageName === 'FrontPage';

  return (
    <div className="min-h-screen bg-white relative">
      {/* The front page opens with the banner and needs no bar. */}
      {!isFront && (
        <>
          <PageNav />
          <header className="bg-white border-b border-[#cfdcc9] px-4 py-5 text-center">
            <p className="flex items-center justify-center gap-3 font-bold text-2xl md:text-3xl text-[#2f4a3a]">
              Remnant Seed Labs
              <span className="rounded-full px-3 py-0.5 text-sm font-bold tracking-wider text-white" style={{ backgroundColor: '#4f7a5e' }}>
                BETA
              </span>
            </p>
            <div className="mt-4 flex items-center justify-center gap-3 flex-wrap">
              {[
                { path: '/Listen', label: 'Listen' },
                { path: '/EbookStore', label: 'E-Books' },
                { path: '/Playlists', label: 'Playlists' },
              ].map(item => (
                <Link
                  key={item.path}
                  to={item.path}
                  className="px-6 py-2 rounded-full border-2 text-lg font-bold"
                  style={{ borderColor: '#4f7a5e', color: '#2f4a3a' }}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </header>
        </>
      )}

      <main className={currentTrack ? 'pb-24' : ''}>{children}</main>
      {/* The front page has its own short last line. */}
      {!isFront && <Footer />}
      <NavArrow />
      <MusicPlayer />
    </div>
  );
}

export default function Layout({ children, currentPageName }) {
  return (
    <PlayerProvider>
      <LayoutContent currentPageName={currentPageName}>
        {children}
      </LayoutContent>
    </PlayerProvider>
  );
}