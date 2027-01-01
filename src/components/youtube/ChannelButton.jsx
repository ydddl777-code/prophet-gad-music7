import React from 'react';
import { Youtube } from 'lucide-react';

export default function ChannelButton({ channel }) {
  return (
    <a
      href={channel.url}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center justify-between gap-4 rounded-xl px-6 py-5 shadow-sm transition-transform hover:-translate-y-0.5 hover:shadow-md border-2"
      style={{ backgroundColor: '#4f7a5e', borderColor: '#9bb8a3' }}
    >
      <span className="flex items-center gap-4 text-left">
        <Youtube className="w-9 h-9 shrink-0" style={{ color: '#ffffff' }} />
        <span>
          <span className="block text-lg font-bold text-white leading-tight">{channel.name}</span>
          <span className="block text-base font-semibold mt-1" style={{ color: '#cfdcc9' }}>
            Watch on YouTube
          </span>
        </span>
      </span>
      <span className="text-white text-2xl leading-none">&#8599;</span>
    </a>
  );
}