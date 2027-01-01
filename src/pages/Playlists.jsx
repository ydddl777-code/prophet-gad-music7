import React, { useState, useEffect } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { base44 } from "@/api/base44Client";
import { ListMusic } from 'lucide-react';
import PlaylistGenerator from '../components/playlist/PlaylistGenerator';
import PlaylistCard from '../components/playlist/PlaylistCard';
import PlaylistDetailView from '../components/playlist/PlaylistDetailView';
import { Link } from 'react-router-dom';

export default function Playlists() {
  const [selectedPlaylist, setSelectedPlaylist] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [authChecked, setAuthChecked] = useState(false);
  const queryClient = useQueryClient();

  useEffect(() => {
    base44.auth.me()
      .then(user => setIsAdmin(user?.role === 'admin'))
      .catch(() => setIsAdmin(false))
      .finally(() => setAuthChecked(true));
  }, []);

  const { data: playlists = [] } = useQuery({
    queryKey: ['playlists'],
    queryFn: () => base44.entities.Playlist.list('-created_date', 1000),
    enabled: isAdmin,
  });

  const { data: tracks = [] } = useQuery({
    queryKey: ['music-tracks'],
    queryFn: () => base44.entities.MusicTrack.list('-created_date', 1000),
    enabled: isAdmin,
  });

  const { data: playlistTracks = [] } = useQuery({
    queryKey: ['playlist-tracks'],
    queryFn: () => base44.entities.PlaylistTrack.list('position', 10000),
    enabled: isAdmin,
  });

  useEffect(() => {
    if (!isAdmin) return;
    const unsubscribe = base44.entities.Playlist.subscribe(() => {
      queryClient.invalidateQueries({ queryKey: ['playlists'] });
    });
    return unsubscribe;
  }, [queryClient, isAdmin]);

  const handleGenerate = async (data) => {
    try {
      const playlist = await base44.entities.Playlist.create({
        name: data.name,
        description: data.description,
        theme: data.theme,
        cover_color: data.cover_color,
        cover_image_url: data.cover_image_url,
        target_duration: data.target_duration
      });

      const trackRecords = data.track_ids.map((trackId, index) => ({
        playlist_id: playlist.id,
        track_id: trackId,
        position: index
      }));

      await base44.entities.PlaylistTrack.bulkCreate(trackRecords);
      
      queryClient.invalidateQueries({ queryKey: ['playlists'] });
      queryClient.invalidateQueries({ queryKey: ['playlist-tracks'] });
    } catch (error) {
      console.error("Failed to create playlist:", error);
    }
  };

  const getPlaylistTrackCount = (playlistId) => {
    return playlistTracks.filter(pt => pt.playlist_id === playlistId).length;
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{backgroundColor: '#2f4a3a'}}>
              <ListMusic className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-slate-900">Playlists</h1>
              <p className="text-slate-600">Create AI-powered playlists from your library</p>
            </div>
          </div>
        </div>
      </div>

      {!authChecked ? null : !isAdmin ? (
        <div className="max-w-3xl mx-auto px-6 py-14 text-center">
          <h2 className="text-2xl font-black" style={{ color: '#2f4a3a' }}>Song Playlists</h2>
          <div className="w-24 h-px mx-auto my-4" style={{ backgroundColor: '#9bb8a3' }} />
          <p className="text-slate-600">Our curated song playlists are being prepared. Until then, every song is available on YouTube.</p>
          <Link
            to="/Listen"
            className="inline-block mt-6 px-6 py-3 rounded-full font-bold text-white border-2"
            style={{ backgroundColor: '#2f4a3a', borderColor: '#9bb8a3' }}
          >
            Hear the Music
          </Link>
        </div>
      ) : (
      <div className="max-w-7xl mx-auto px-6 py-8 space-y-8">
        <PlaylistGenerator tracks={tracks} onGenerate={handleGenerate} />

        {playlists.length === 0 ? (
          <div className="text-center py-12">
            <ListMusic className="w-16 h-16 text-slate-300 mx-auto mb-4" />
            <p className="text-slate-600">No playlists yet. Generate one above!</p>
          </div>
        ) : (
          <div>
            <h2 className="text-xl font-bold text-slate-800 mb-4">
              Your Playlists ({playlists.length})
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {playlists.map((playlist) => (
                <PlaylistCard
                  key={playlist.id}
                  playlist={playlist}
                  trackCount={getPlaylistTrackCount(playlist.id)}
                  onView={() => setSelectedPlaylist(playlist)}
                  onDelete={() => queryClient.invalidateQueries({ queryKey: ['playlists'] })}
                />
              ))}
            </div>
          </div>
        )}
      </div>
      )}

      {selectedPlaylist && (
        <PlaylistDetailView
          playlist={selectedPlaylist}
          onClose={() => setSelectedPlaylist(null)}
          allTracks={tracks}
        />
      )}
    </div>
  );
}