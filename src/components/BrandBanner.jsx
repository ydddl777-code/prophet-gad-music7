import React from 'react';

/** Soft dark glow that keeps the letters readable without a heavy box. */
const softShadow = '0 0 3px rgba(18,36,26,0.9), 0 2px 6px rgba(18,36,26,0.8), 0 0 22px rgba(18,36,26,0.65)';

const Beta = ({ style }) => (
  <span
    className="inline-block rounded-full font-bold text-white"
    style={{ background: '#4f7a5e', border: '1px solid #cfdcc9', letterSpacing: '0.12em', padding: '0.25em 0.8em', ...style }}
  >
    BETA
  </span>
);

/**
 * Full-width meadow banner. The picture carries no lettering: the words are
 * real page text. On the music page Remnant Seed Labs is the biggest line,
 * then the name of the page, then a verse from the Holy Bible (KJV).
 * Computer: words over the open sky on the right. Phone: picture on top,
 * words underneath, so the two avatars stay in view.
 */
export const BrandBanner = ({ title, subtitle, verse, verseRef, picture = '/images/meadow-banner.jpg' }) => (
  <section
    className="relative w-full bg-[#eef3ea]"
    aria-label="Prophet Gad with a harp and Prophetess Huldah with a basket of fruit walk beside a quiet stream in a flowering meadow"
  >
    {/* Computer */}
    <div
      className="hidden w-full items-center justify-end bg-cover bg-no-repeat md:flex"
      style={{ backgroundImage: `url(${picture})`, backgroundPosition: 'center 20%', height: 'clamp(300px, 37vw, 700px)' }}
    >
      <div
        className="rounded-3xl text-center"
        style={{
          marginRight: '2.5%',
          marginBottom: '4%',
          padding: '1vw 1.4vw 1.4vw',
          // Kept very faint on purpose: the meadow must show through.
          background: 'rgba(47, 74, 58, 0.12)',
        }}
      >
        <h1
          className="m-0 whitespace-nowrap font-black"
          style={{ color: '#ffe06b', fontSize: '6vw', lineHeight: 1.1, letterSpacing: '-0.01em', textShadow: softShadow }}
        >
          {title}
        </h1>
        <div className="flex items-center justify-center gap-[1.2vw]" style={{ marginTop: '0.3vw' }}>
          <p className="m-0 whitespace-nowrap font-bold text-white" style={{ fontSize: '3.8vw', lineHeight: 1.15, textShadow: softShadow }}>
            {subtitle}
          </p>
          <Beta style={{ fontSize: 'max(14px, 1.15vw)' }} />
        </div>
        <p className="m-0 whitespace-nowrap font-bold text-white" style={{ fontSize: '2.1vw', lineHeight: 1.3, marginTop: '0.8vw', textShadow: softShadow }}>
          {verse}
        </p>
        <p className="m-0 font-bold" style={{ color: '#ffe06b', fontSize: 'max(16px, 1.5vw)', lineHeight: 1.3, textShadow: softShadow }}>
          {verseRef}
        </p>
      </div>
    </div>

    {/* Phone */}
    <div className="md:hidden">
      <div
        className="w-full bg-cover bg-no-repeat"
        style={{ backgroundImage: `url(${picture})`, backgroundPosition: '20% center', height: '68vw' }}
      />
      <div className="px-3 pb-7 pt-5 text-center">
        <h1 className="m-0 font-black text-[#2f4a3a]" style={{ fontSize: '14.5vw', lineHeight: 1.02, letterSpacing: '-0.01em' }}>
          {title}
        </h1>
        <div className="mt-3 flex items-center justify-center gap-3">
          <p className="m-0 whitespace-nowrap font-bold text-[#4f7a5e]" style={{ fontSize: '8vw', lineHeight: 1.15 }}>
            {subtitle}
          </p>
          <Beta style={{ fontSize: 14 }} />
        </div>
        <p className="m-0 mt-4 font-bold text-[#2f4a3a]" style={{ fontSize: '5.4vw', lineHeight: 1.3, textWrap: 'balance' }}>
          {verse}
        </p>
        <p className="m-0 mt-1 font-bold text-[#4f7a5e]" style={{ fontSize: '4.6vw', lineHeight: 1.3 }}>
          {verseRef}
        </p>
      </div>
    </div>
  </section>
);

export default BrandBanner;
