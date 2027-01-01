import React, { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import { base44 } from '@/api/base44Client';

// The owner sees the page. Everybody else goes to the front page, even when
// they type the address of a hidden page themselves.
export default function OwnerOnly({ children }) {
  const [state, setState] = useState('checking');

  useEffect(() => {
    base44.auth.me()
      .then((user) => setState(user?.role === 'admin' ? 'owner' : 'visitor'))
      .catch(() => setState('visitor'));
  }, []);

  if (state === 'checking') {
    return (
      <div className="flex min-h-screen items-center justify-center bg-white">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-slate-200 border-t-[#2f4a3a]" />
      </div>
    );
  }
  return state === 'owner' ? children : <Navigate to="/" replace />;
}
