import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ShieldAlert } from 'lucide-react';
import { base44 } from '@/api/base44Client';

export default function AdminRoute({ children }) {
  const [state, setState] = useState('checking');

  useEffect(() => {
    base44.auth.me()
      .then(user => setState(user?.role === 'admin' ? 'admin' : 'denied'))
      .catch(() => setState('denied'));
  }, []);

  if (state === 'checking') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="w-8 h-8 border-4 border-slate-200 border-t-[#8B0000] rounded-full animate-spin" />
      </div>
    );
  }

  if (state === 'denied') {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center p-6">
        <div className="max-w-md text-center">
          <ShieldAlert className="w-12 h-12 mx-auto mb-4" style={{ color: '#8B0000' }} />
          <h1 className="text-xl font-bold text-slate-900 mb-2">Admin sign-in required</h1>
          <p className="text-slate-600 mb-6">
            This page is only available to the catalog administrator.
          </p>
          <Link
            to="/"
            className="inline-block px-6 py-3 rounded-full font-bold text-white"
            style={{ backgroundColor: '#8B0000' }}
          >
            Back to the music library
          </Link>
        </div>
      </div>
    );
  }

  return children;
}