import React from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from './utils';
import { ListMusic } from 'lucide-react';
import { PlayerProvider, usePlayer } from './components/music/PlayerContext';
import MusicPlayer from './components/music/MusicPlayer';
import NavArrow from './components/NavArrow';
import Footer from './components/Footer';

function LayoutContent({ children, currentPageName }) {
  const { currentTrack } = usePlayer();

  const navItems = [
    { name: 'MusicLibrary', label: 'Music', icon: null },
    { name: 'EbookStore', label: 'E-Books', icon: null },
    { name: 'Playlists', label: 'Playlists', icon: ListMusic },
  ];

  return (
    <div className="min-h-screen bg-white relative">
      {/* The front page opens with the banner; its links are large and sit lower on the page. */}
      {currentPageName !== 'MusicLibrary' && (
      <nav className="bg-white border-b border-slate-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center gap-8 h-20">
            <div className="flex items-center gap-6 font-bold text-xl flex-1">
              {/* Center Title - Takes full width */}
              <div className="flex flex-col leading-tight flex-1 text-center">
                <span className="font-black tracking-tight text-2xl" style={{color: '#2f4a3a'}}>
                  Remnant Seed Labs
                </span>
                <span className="text-[0.6rem] font-bold tracking-widest uppercase text-white px-2 py-0.5 rounded-full self-center border" style={{backgroundColor: '#2f4a3a', borderColor: '#9bb8a3'}}>BETA</span>
                <span className="text-[0.6rem] tracking-[0.2em] uppercase text-slate-500 mt-0.5">
                  presents the music of Prophet Gad &amp; Prophetess Huldah
                </span>
              </div>
            </div>
          </div>

          {/* Main navigation — full labels for clarity */}
          <div className="flex items-center justify-center gap-2 sm:gap-4 pb-3 flex-wrap">
            {[
              { path: '/', label: 'Music Library' },
              { path: '/EbookStore', label: 'E-Books' },
              { path: '/Playlists', label: 'Playlists' },
            ].map(item => (
              <Link
                key={item.path}
                to={item.path}
                className="px-4 py-2 rounded-full border text-sm font-semibold transition-colors"
                style={{ borderColor: '#2f4a3a', color: '#2f4a3a' }}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </nav>
      )}

      <main className={currentTrack ? 'pb-24' : ''}>{children}</main>
      <Footer />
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