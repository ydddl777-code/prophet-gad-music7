import React, { useEffect, useState } from 'react';
import { base44 } from '@/api/base44Client';
import { Link } from 'react-router-dom';
import { CheckCircle2, Download, Music2, Loader2, Mail, ShieldAlert } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function PurchaseSuccess() {
  const [status, setStatus] = useState('loading'); // loading | ready | unverified
  const [reason, setReason] = useState('');
  const [downloadUrl, setDownloadUrl] = useState(null);
  const [trackTitle, setTrackTitle] = useState('');
  const [trackArtist, setTrackArtist] = useState('');
  const [coverArt, setCoverArt] = useState(null);
  const [downloading, setDownloading] = useState(false);

  // The only thing this page accepts from the address bar is the order's claim
  // token. The track, the payment and the file are resolved on the server.
  const claim = new URLSearchParams(window.location.search).get('claim') || '';

  useEffect(() => {
    if (!claim) {
      setStatus('unverified');
      return;
    }
    let cancelled = false;
    base44.functions.invoke('generateDownloadLink', { claim })
      .then(res => {
        if (cancelled) return;
        if (res.data?.download_url) {
          setDownloadUrl(res.data.download_url);
          setTrackTitle(res.data.track_title || 'Your track');
          setTrackArtist(res.data.track_artist || 'Prophet Gad');
          if (res.data.cover_art_url) setCoverArt(res.data.cover_art_url);
          setStatus('ready');
        } else {
          setReason(res.data?.error || '');
          setStatus('unverified');
        }
      })
      .catch(err => {
        if (cancelled) return;
        setReason(err?.response?.data?.error || '');
        setStatus('unverified');
      });
    return () => { cancelled = true; };
  }, [claim]);

  const handleDownload = async () => {
    if (!downloadUrl) return;
    setDownloading(true);
    try {
      const response = await fetch(downloadUrl);
      const blob = await response.blob();
      const blobUrl = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = blobUrl;
      a.download = `${trackTitle || 'track'}.mp3`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(blobUrl);
    } catch {
      window.open(downloadUrl, '_blank');
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-6">
      <div className="bg-white rounded-2xl shadow-xl p-10 max-w-md w-full text-center">

        {status === 'loading' && (
          <>
            <Loader2 className="w-12 h-12 text-amber-500 animate-spin mx-auto mb-4" />
            <p className="text-slate-600 font-semibold">Verifying your payment with Square...</p>
          </>
        )}

        {status === 'unverified' && (
          <>
            <div className="w-20 h-20 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-6">
              <ShieldAlert className="w-10 h-10 text-red-500" />
            </div>
            <h1 className="text-xl font-bold text-slate-800 mb-2">We couldn't confirm this order</h1>
            <p className="text-slate-500 mb-6">
              {reason || 'This page only releases a song after Square confirms a completed payment for that order.'}
            </p>
            <p className="text-slate-500 text-sm mb-6">
              If you were charged, open the download link in your Square receipt email, or contact support with your order details.
            </p>
            <Link to="/">
              <Button variant="outline" className="w-full">Back to the music library</Button>
            </Link>
          </>
        )}

        {status === 'ready' && (
          <>
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="w-10 h-10 text-green-600" />
            </div>

            <h1 className="text-2xl font-bold text-slate-800 mb-2">Payment Successful!</h1>
            <p className="text-slate-500 mb-1">Thank you for your purchase.</p>
            <p className="text-slate-700 font-semibold mb-6">"{trackTitle}"</p>

            {coverArt && (
              <img src={coverArt} alt="Album art" className="w-32 h-32 object-cover rounded-xl mx-auto mb-6 shadow" />
            )}

            <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-4 text-left">
              <p className="text-xs text-amber-700 font-semibold uppercase tracking-wider mb-1">Artist</p>
              <p className="font-semibold text-slate-800">{trackArtist}</p>
              <p className="text-xs text-slate-500 mt-1">Thread Bear Music · Remnant Seed Labs LLC</p>
            </div>

            <div className="flex items-center gap-2 bg-green-50 border border-green-200 rounded-xl p-3 mb-5 text-left">
              <Mail className="w-5 h-5 text-green-500 shrink-0" />
              <p className="text-xs text-green-700 font-semibold">A download link has also been sent to your email by Square.</p>
            </div>

            <Button
              onClick={handleDownload}
              disabled={downloading}
              className="w-full bg-[#8B0000] hover:bg-[#6d0000] text-white font-semibold py-3 mb-3"
            >
              {downloading ? (
                <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Downloading...</>
              ) : (
                <><Download className="w-4 h-4 mr-2" /> Download Track</>
              )}
            </Button>

            <Link to="/">
              <Button variant="outline" className="w-full">
                <Music2 className="w-4 h-4 mr-2" />
                Back to the music library
              </Button>
            </Link>
          </>
        )}
      </div>
    </div>
  );
}