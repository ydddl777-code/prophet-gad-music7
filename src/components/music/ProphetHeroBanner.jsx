import React from 'react';
import VideoStrip from './VideoStrip';
import { BrandBanner } from '../BrandBanner';

const AVATARS = [
  { name: 'Prophet Gad', image: '/images/gad-avatar.jpg' },
  { name: 'Prophetess Huldah', image: '/images/huldah-avatar.jpg' },
];

// Front of the music site: the shared meadow banner, one main button and the
// two avatars. The words are kept few and large on purpose.
export default function ProphetHeroBanner({ showVideoStrip = false }) {
  const goToMusic = () =>
    document.getElementById('listen-on-youtube')?.scrollIntoView({ behavior: 'smooth' });

  return (
    <div style={{ fontFamily: "Arial, 'Helvetica Neue', Helvetica, sans-serif", background: '#f9fbf7' }}>
      <BrandBanner
        appName="Prophet Gad Music"
        tagline="Songs for the remnant."
        nameSize="5.7vw"
        nameSizePhone="14vw"
      />

      <div className="flex flex-col items-center mx-auto px-5 pt-11 pb-14" style={{ maxWidth: 1100 }}>
        <button
          type="button"
          onClick={goToMusic}
          className="rounded-full font-bold text-white transition-colors bg-[#4f7a5e] hover:bg-[#426a50]"
          style={{ fontSize: 28, lineHeight: 1.2, padding: '20px 54px', boxShadow: '0 4px 14px rgba(47,74,58,0.30)' }}
        >
          Hear the Music
        </button>
        <p className="text-center text-[#2f4a3a]" style={{ margin: '22px 0 0', fontSize: 22, lineHeight: 1.45 }}>
          Free to hear on YouTube, in three languages.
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
      </div>

      {/* VIDEO STRIP — admin only */}
      {showVideoStrip && <VideoStrip />}
    </div>
  );
}
