import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import VideoStrip from './VideoStrip';
import WhoIsGadPanel from './WhoIsGadPanel';
import { Users } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const FEATURED_TRACKS = [
  { title: "Thunder Road Gospel", url: "https://media.base44.com/files/public/698ae99a8f13115b248081e9/764554286_ThunderRoadGospel7.mp3" },
  { title: "Nail on the Wall", url: "https://media.base44.com/files/public/698ae99a8f13115b248081e9/ffafd67b3_NailontheWall.mp3" },
  { title: "Warning in the Dark", url: "https://media.base44.com/files/public/698ae99a8f13115b248081e9/80718d646_WarningintheDark.mp3" },
  { title: "Watchman on Zion's Gate", url: "https://media.base44.com/files/public/698ae99a8f13115b248081e9/749a77171_WatchmanonZionsGate1.mp3" },
];


const AVATARS = [
  { url: "https://media.base44.com/images/public/698ae99a8f13115b248081e9/174f16dda_bestphoto-1784965279048.png" },
  { url: "https://media.base44.com/images/public/698ae99a8f13115b248081e9/c6f7a995d_Gad45.png" },
  { url: "https://media.base44.com/images/public/698ae99a8f13115b248081e9/72e7a27d4_Gadintuxedo.png" },
  { url: "https://media.base44.com/images/public/698ae99a8f13115b248081e9/4acf0671b_gad999.png" },
  { url: "https://media.base44.com/images/public/698ae99a8f13115b248081e9/b5fff0d12_Gemini_Generated_Image_5wff025wff025wff.png" },
  { url: "https://media.base44.com/images/public/698ae99a8f13115b248081e9/2f569c454_bestphoto-1785255539300.png" },
  { url: "https://media.base44.com/images/public/698ae99a8f13115b248081e9/2f758ffd3_ProphetessConcert7.png" },
  { url: "https://media.base44.com/images/public/698ae99a8f13115b248081e9/183fe7d96_ProphetessGarden1.png" },
  { url: "https://media.base44.com/images/public/698ae99a8f13115b248081e9/c22b8c106_ConcertGadandHuldah1.png" },
];



export default function ProphetHeroBanner({ showVideoStrip = false }) {
  const [avatarIndex, setAvatarIndex] = useState(0);
  const [showWhoIsGad, setShowWhoIsGad] = useState(false);
  const [lang, setLang] = useState(() => localStorage.getItem('pg_lang') || 'English');
  useEffect(() => { localStorage.setItem('pg_lang', lang); }, [lang]);

  useEffect(() => {
    const interval = setInterval(() => {
      setAvatarIndex(i => (i + 1) % AVATARS.length);
    }, 13000);
    return () => clearInterval(interval);
  }, []);



  return (
    <div className="mb-10">
      {/* TICKER */}
      <div className="bg-white border-y border-[#8B0000]/30 py-4 px-6 relative">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-lg sm:text-xl font-black tracking-wide uppercase leading-tight mb-1" style={{color: '#a01828'}}>Earth's Last Day Final Warning Message</p>
          <p className="text-xs sm:text-sm tracking-[0.2em] uppercase font-semibold" style={{color: '#8B0000'}}>The Hour of His Judgment Is Come</p>
        </div>
        <span className="absolute bottom-2 right-4 text-[0.55rem] tracking-widest uppercase" style={{color: '#a01828', opacity: 0.7}}>— Revelation 14:7</span>
      </div>

      {/* HERO */}
      <div className="relative bg-white overflow-hidden">
        <div className="absolute inset-0 opacity-[0.04]" style={{backgroundImage: 'radial-gradient(circle at 20% 50%, #8B0000 0%, transparent 50%), radial-gradient(circle at 80% 50%, #a01828 0%, transparent 50%)'}} />

        {/* Language Switcher - left side, in line with the carousel */}
        <div className="hidden md:flex absolute left-6 top-8 z-10 flex-col items-center gap-3">
          <Select value={lang} onValueChange={setLang}>
            <SelectTrigger className="w-[150px] h-9 text-sm border-[#8B0000]/30 text-[#8B0000] bg-white">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="English">English</SelectItem>
              <SelectItem value="Spanish">Spanish</SelectItem>
              <SelectItem value="Creole">Haitian Creole</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="relative max-w-7xl mx-auto px-6 pt-8 pb-10 flex flex-col items-center gap-8">

          {/* CAROUSEL PORTRAIT */}
          <div className="relative w-56 h-72 rounded-xl overflow-hidden border-2 border-[#8B0000]/40 shadow-lg shadow-[#8B0000]/15 shrink-0">
            {AVATARS.map((avatar, i) => (
              <img
                key={i}
                src={avatar.url}
                alt={avatar.caption}
                className={`absolute inset-0 w-full h-full object-cover object-top transition-opacity duration-1000 ${i === avatarIndex ? 'opacity-100' : 'opacity-0'}`}
              />
            ))}
          </div>

          {/* TEXT CONTENT */}
          <div className="flex-1 text-slate-800 text-center max-w-2xl">
            {/* Tagline badge */}
            <div className="inline-flex items-center gap-2 bg-[#8B0000]/5 border border-[#8B0000]/40 rounded-full px-4 py-1.5 text-xs font-semibold mb-4" style={{color: '#8B0000'}}>
              <span className="w-2 h-2 rounded-full animate-pulse" style={{backgroundColor: '#a01828'}} />
              Prophet Gad comes in the same spirit of the ancient Hebrew Israelite prophets
            </div>

            {/* Bio */}
            <div className="text-slate-700 text-base leading-relaxed mb-6 text-justify">
              <p>
                In the spirit of ancient Hebrew seers, Prophet Gad has emerged as a prophetic voice for this generation. Born in a Caribbean nation rooted in biblical tradition, he was consecrated at age four and sent to the U.S. in secret for protection, where he was raised and educated in New York. Bearing the mantle of the biblical Prophet Gad, his life has mirrored the trials of the prophets of old, marked by exile and miraculous returns. Now, he delivers an urgent and uncompromising message: <strong style={{color: '#a01828'}}>repent or die.</strong>
              </p>
            </div>

            {/* Who Is Prophet Gad */}
            <div className="flex flex-wrap justify-center gap-3 mb-6">
              <button
                onClick={() => setShowWhoIsGad(true)}
                className="flex items-center gap-2 bg-white hover:bg-[#8B0000]/10 border border-[#8B0000] text-[#8B0000] px-4 py-3 rounded-xl transition-colors text-sm font-semibold"
              >
                <Users className="w-4 h-4 flex-shrink-0" style={{color: '#8B0000'}} />
                Who Is Prophet Gad
              </button>
            </div>

            {/* The Ecosystem — 5 boxes in one row */}
            <div className="w-full">
              <p className="text-xs tracking-[0.2em] uppercase text-slate-600 text-center mb-3 font-semibold">The Ecosystem</p>
              <div className="flex gap-2 justify-center flex-wrap">
                {[
                  { panel: true, emoji: '👤', label: 'About', sub: 'The Man & Mission', desc: 'Learn who Prophet Gad is — his calling, his mission, and the message he carries for this generation.' },
                  { scrollTo: 'music-catalog', emoji: '🎵', label: 'Music', sub: 'Prophetic Catalog', desc: 'The full prophetic music catalog — oracles set to rhythm. Stream previews and purchase full downloads.' },
                  { href: 'https://pgfc.ai', emoji: '🙏', label: 'Fervent Counsel', sub: 'Biblical Counsel', desc: 'Bring your troubles and receive biblical guidance and prayer. Worldwide. Anyone. Anytime.' },
                  { href: 'https://pgcs.ai', emoji: '🔍', label: 'Clear Signal', sub: 'Music Discernment', desc: 'Analyze any song for spiritual content. Know what you\'re feeding your spirit.' },
                  { href: 'https://pgdd.ai', emoji: '🛡️', label: 'Doctrinal Defense', sub: 'Doctrinal Defense', desc: 'Bible doctrinal defense. Prophet Gad takes on all challengers from the Word of the God of Israel — chapter and verse.' },
                  { internal: '/EbookStore', emoji: '📖', label: 'E-Books', sub: 'Written Word', desc: 'Prophetic writings, doctrinal studies, and spirit-filled books from Prophet Gad.' },
                ].map(app => {
                  const tileClass = "flex flex-col items-center gap-0.5 bg-white hover:bg-[#8B0000]/10 border border-[#8B0000]/40 rounded-lg px-2.5 py-2 transition-colors text-center w-[92px] shadow-sm";
                  const tileBody = (
                    <>
                      <span className="text-xl">{app.emoji}</span>
                      <span className="font-bold text-[0.68rem] uppercase tracking-wide leading-tight" style={{color: '#8B0000'}}>{app.label}</span>
                      <span className="text-slate-600 text-[0.6rem] leading-tight">{app.sub}</span>
                    </>
                  );
                  const Tile = app.panel
                    ? <button type="button" onClick={() => setShowWhoIsGad(true)} className={tileClass}>{tileBody}</button>
                    : app.scrollTo
                    ? <button type="button" onClick={() => document.getElementById(app.scrollTo)?.scrollIntoView({ behavior: 'smooth' })} className={tileClass}>{tileBody}</button>
                    : app.internal
                    ? <Link to={app.internal} className={tileClass}>{tileBody}</Link>
                    : <a href={app.href} target="_blank" rel="noopener noreferrer" className={tileClass}>{tileBody}</a>;
                  return (
                    <div key={app.label} className="relative group/eco">
                      {Tile}
                      {/* Tooltip */}
                      <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-44 bg-white border border-[#8B0000]/30 rounded-lg p-2.5 text-xs text-slate-700 leading-relaxed shadow-xl opacity-0 group-hover/eco:opacity-100 pointer-events-none transition-opacity z-50 text-left">
                        <p className="font-bold mb-1" style={{color: '#8B0000'}}>{app.label}</p>
                        <p>{app.desc}</p>
                        <p className="mt-1.5 text-[0.6rem] font-semibold" style={{color: '#8B0000'}}>{app.internal ? 'Coming soon' : 'Click to visit →'}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* VIDEO STRIP — admin only */}
      {showVideoStrip && <VideoStrip />}

      {/* MODALS */}
      {showWhoIsGad && <WhoIsGadPanel onClose={() => setShowWhoIsGad(false)} />}
    </div>
  );
}