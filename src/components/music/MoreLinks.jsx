import React from 'react';
import { Link } from 'react-router-dom';

const LINKS = [
  { label: 'E-Books', to: '/EbookStore' },
  { label: 'Playlists', to: '/Playlists' },
  { label: 'Fervent Counsel', href: 'https://pgfc.ai' },
  { label: 'Clear Signal', href: 'https://pgcs.ai' },
  { label: 'The Threshing Floor', href: 'https://pgdd.ai' },
];

const pill =
  'inline-block rounded-full border-2 border-[#4f7a5e] bg-white hover:bg-[#eef3ea] text-[#2f4a3a] font-bold transition-colors';
const pillStyle = { fontSize: 20, lineHeight: 1.2, padding: '14px 28px' };

// Large, plain links to the rest of this site and to the sister apps.
export default function MoreLinks() {
  return (
    <nav aria-label="More from Remnant Seed Labs" className="flex flex-wrap justify-center gap-4 px-5 pb-6">
      {LINKS.map(({ label, to, href }) =>
        to ? (
          <Link key={label} to={to} className={pill} style={pillStyle}>{label}</Link>
        ) : (
          <a key={label} href={href} target="_blank" rel="noopener noreferrer" className={pill} style={pillStyle}>{label}</a>
        )
      )}
    </nav>
  );
}
