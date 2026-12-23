import React from 'react';
import ChannelButton from './ChannelButton';
import PlaylistCard from './PlaylistCard';
import { CHANNELS, PLAYLIST_GROUPS } from './youtubeData';

export default function YouTubeSection() {
  return (
    <section id="listen-on-youtube" className="bg-white">
      <div className="max-w-7xl mx-auto px-6 py-10">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-black tracking-tight" style={{ color: '#8B0000' }}>
            Listen on YouTube
          </h2>
          <div className="w-24 h-px mx-auto my-4" style={{ backgroundColor: '#C9A84C' }} />
          <p className="text-slate-600 text-sm max-w-2xl mx-auto">
            Choose your language channel below, or open a playlist by type. Everything plays on YouTube.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
          {CHANNELS.map(channel => (
            <ChannelButton key={channel.id} channel={channel} />
          ))}
        </div>

        {PLAYLIST_GROUPS.map(group => (
          <div key={group.title} className="mb-10">
            <div className="flex items-baseline justify-between gap-4 mb-1">
              <h3 className="text-lg font-black uppercase tracking-widest" style={{ color: '#8B0000' }}>
                {group.title}
              </h3>
              <span className="text-xs text-slate-500 hidden sm:block">{group.note}</span>
            </div>
            <div className="h-px w-full mb-5" style={{ backgroundColor: '#C9A84C' }} />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {group.playlists.map(playlist => (
                <PlaylistCard key={playlist.id} playlist={playlist} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}