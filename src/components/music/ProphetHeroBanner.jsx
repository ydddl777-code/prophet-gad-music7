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
  const [showWhoIsGad, setShowWhoIsGad] = useState(false);
  const [lang, setLang] = useState(() => localStorage.getItem('pg_lang') || 'English');
  useEffect(() => { localStorage.setItem('pg_lang', lang); }, [lang]);


  return (
    <div className="mb-10">
      {/* MEADOW HERO with title box */}
      <section
        className="relative w-full flex flex-col items-center md:flex-row md:items-center md:justify-end md:px-0 md:py-6 md:min-h-[clamp(300px,30vw,460px)] bg-[#eef3ea] md:bg-[#cfe0ee] md:bg-[url('/images/meadow-couple-hero.jpg')] md:bg-cover md:bg-no-repeat md:bg-[position:center_56%]"
        aria-label="A man with a harp and a woman carrying a basket of fruit walk beside a quiet stream in a flowering meadow"
      >
        {/* Phone: picture on top, title box underneath so the couple stays in view */}
        <div className="md:hidden w-full h-[280px] bg-cover bg-no-repeat bg-[position:22%_55%]"
          style={{ backgroundImage: "url('/images/meadow-couple-hero.jpg')" }} />
        <div className="w-[calc(100%-2rem)] md:w-[45%] max-w-[680px] md:max-w-none my-4 md:my-0 md:mr-[18%] md:self-center text-center"
          style={{ containerType: 'inline-size' }}>
          <div className="rounded-[18px]" style={{ background: 'rgba(52, 72, 78, 0.18)', padding: '2.6cqw 3cqw 3cqw' }}>
            <h1 className="m-0 font-extrabold whitespace-nowrap"
              style={{ color: '#f7d560', textShadow: '0 2px 4px rgba(0,0,0,0.6)', fontSize: 'clamp(1rem, 7.6cqw, 4rem)', lineHeight: 1.15 }}>
              Remnant Seed Labs
            </h1>
            <p className="mb-0 font-bold whitespace-nowrap"
              style={{ color: '#ffffff', textShadow: '0 1px 4px rgba(0,0,0,0.75)', fontSize: 'clamp(0.55rem, 3.05cqw, 1.6rem)', marginTop: '0.35em' }}>
              Presents the music of Prophet Gad &amp; Prophetess Huldah
            </p>
          </div>
        </div>
      </section>
      <div className="w-full flex justify-end px-4 md:px-[5%] pt-2 bg-[#f4f7f1]">
        <span className="inline-block px-3 py-0.5 rounded-full border border-[#b5473c] text-[#b5473c] font-bold tracking-[1.5px]" style={{ fontSize: '0.7rem' }}>
          BETA
        </span>
      </div>

      {/* HERO */}
      <div className="relative bg-white overflow-hidden">
        <div className="absolute inset-0 opacity-[0.04]" style={{backgroundImage: 'radial-gradient(circle at 20% 50%, #2f4a3a 0%, transparent 50%), radial-gradient(circle at 80% 50%, #4f7a5e 0%, transparent 50%)'}} />

        {/* Language Switcher - left side, in line with the carousel */}
        <div className="hidden md:flex absolute left-6 top-8 z-10 flex-col items-center gap-3">
          <Select value={lang} onValueChange={setLang}>
            <SelectTrigger className="w-[150px] h-9 text-sm border-[#2f4a3a]/30 text-[#2f4a3a] bg-white">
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

          {/* OUR AVATARS */}
          <div className="w-fit max-w-full mx-auto">
            <img
              src="/images/gad-huldah-avatars.jpg"
              alt="AI Avatar Prophet Gad and AI Avatar Prophetess Huldah"
              className="block w-auto h-auto max-w-full max-h-[62vh] mx-auto rounded-2xl shadow-md border border-[#dfe8da]"
            />
            <div className="grid grid-cols-2 gap-3 mt-4 text-center">
              <div className="text-[#2f4a3a] font-black text-base sm:text-xl leading-tight">
                <span className="block text-[0.65rem] sm:text-xs font-bold tracking-[0.2em] uppercase text-[#4f7a5e]">AI Avatar</span>
                Prophet Gad
              </div>
              <div className="text-[#2f4a3a] font-black text-base sm:text-xl leading-tight">
                <span className="block text-[0.65rem] sm:text-xs font-bold tracking-[0.2em] uppercase text-[#4f7a5e]">AI Avatar</span>
                Prophetess Huldah
              </div>
            </div>
          </div>

          {/* TEXT CONTENT */}
          <div className="flex-1 text-slate-800 text-center max-w-2xl">
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed mb-8">
              The music of our avatars, grounded in the Holy Bible. Free to hear on YouTube.
            </p>

            {/* The Ecosystem — 5 boxes in one row */}
            <div className="w-full">
              <p className="text-xs tracking-[0.2em] uppercase text-slate-600 text-center mb-3 font-semibold">The Ecosystem</p>
              <div className="flex gap-2 justify-center flex-wrap">
                {[
                  { scrollTo: 'music-catalog', emoji: '🎵', label: 'Music', sub: 'Catalog', desc: 'The full music catalog. Stream previews and purchase full downloads.' },
                  { href: 'https://pgfc.ai', emoji: '🙏', label: 'Fervent Counsel', sub: 'Biblical Counsel', desc: 'Bring your troubles and receive biblical guidance and prayer. Worldwide. Anyone. Anytime.' },
                  { href: 'https://pgcs.ai', emoji: '🔍', label: 'Clear Signal', sub: 'Music Discernment', desc: 'Analyze any song for spiritual content. Know what you\'re feeding your spirit.' },
                  { href: 'https://pgdd.ai', emoji: '🛡️', label: 'Doctrinal Defense', sub: 'Doctrinal Defense', desc: 'Bible doctrinal defense. Prophet Gad takes on all challengers from the Word of the God of Israel — chapter and verse.' },
                  { internal: '/EbookStore', emoji: '📖', label: 'E-Books', sub: 'Written Word', desc: 'Prophetic writings, doctrinal studies, and spirit-filled books from Prophet Gad.' },
                ].map(app => {
                  const tileClass = "flex flex-col items-center gap-0.5 bg-white hover:bg-[#2f4a3a]/10 border border-[#2f4a3a]/40 rounded-lg px-2.5 py-2 transition-colors text-center w-[92px] shadow-sm";
                  const tileBody = (
                    <>
                      <span className="text-xl">{app.emoji}</span>
                      <span className="font-bold text-[0.68rem] uppercase tracking-wide leading-tight" style={{color: '#2f4a3a'}}>{app.label}</span>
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
                      <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-44 bg-white border border-[#2f4a3a]/30 rounded-lg p-2.5 text-xs text-slate-700 leading-relaxed shadow-xl opacity-0 group-hover/eco:opacity-100 pointer-events-none transition-opacity z-50 text-left">
                        <p className="font-bold mb-1" style={{color: '#2f4a3a'}}>{app.label}</p>
                        <p>{app.desc}</p>
                        <p className="mt-1.5 text-[0.6rem] font-semibold" style={{color: '#2f4a3a'}}>{app.internal ? 'Coming soon' : 'Click to visit →'}</p>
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