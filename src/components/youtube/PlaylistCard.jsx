import React from 'react';
import { ListVideo, ExternalLink } from 'lucide-react';
import { playlistUrl } from './youtubeData';

export default function PlaylistCard({ playlist }) {
  return (
    <a
      href={playlistUrl(playlist.id)}
      target="_blank"
      rel="noopener noreferrer"
      className="flex flex-col justify-between rounded-xl bg-white border p-5 shadow-sm transition-shadow hover:shadow-md"
      style={{ borderColor: '#9bb8a3' }}
    >
      <div className="flex items-start gap-3">
        <ListVideo className="w-5 h-5 shrink-0 mt-0.5" style={{ color: '#2f4a3a' }} />
        <div>
          <p className="font-bold text-slate-900 leading-snug">{playlist.title}</p>
          <span
            className="inline-block mt-2 text-[0.65rem] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full border"
            style={{ color: '#2f4a3a', borderColor: '#9bb8a3', backgroundColor: '#fdfaf2' }}
          >
            {playlist.language}
          </span>
        </div>
      </div>
      <p className="flex items-center gap-1 text-xs font-semibold mt-4" style={{ color: '#2f4a3a' }}>
        Open playlist on YouTube <ExternalLink className="w-3.5 h-3.5" />
      </p>
    </a>
  );
}