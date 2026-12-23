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
      <nav className="bg-white border-b border-slate-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center gap-8 h-20">
            <div className="flex items-center gap-6 font-bold text-xl flex-1">
              {/* Lion Logo - Left */}
              <img 
                src="https://media.base44.com/images/public/698ae99a8f13115b248081e9/2a3fa5869_Lionicon.png" 
                alt="Lion of Judah" 
                className="w-20 h-20 object-contain"
              />
              
              {/* Center Title - Takes full width */}
              <div className="flex flex-col leading-tight flex-1 text-center">
                <span className="font-black tracking-tight text-2xl" style={{color: '#8B0000'}}>
                  Prophet Gad Music Catalog
                </span>
                <span className="text-[0.6rem] font-bold tracking-widest uppercase text-white px-2 py-0.5 rounded-full self-center border" style={{backgroundColor: '#8B0000', borderColor: '#C9A84C'}}>BETA</span>
                <span className="text-[0.6rem] tracking-[0.2em] uppercase text-slate-500 mt-0.5">
                  Thread Bear Music &mdash; Remnant Seed Labs LLC
                </span>
              </div>

              {/* Breastplate Logo - Right (symmetrical with lion on left) */}
              <img 
                src="https://media.base44.com/images/public/698ae99a8f13115b248081e9/07220d847_Breastplateicon.png" 
                alt="High Priest Breastplate" 
                className="w-20 h-20 object-contain"
              />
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
                style={{ borderColor: '#8B0000', color: '#8B0000' }}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </nav>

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