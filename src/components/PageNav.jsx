import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Home } from 'lucide-react';

const BUTTON =
  'inline-flex items-center gap-2 rounded-full px-5 h-12 text-lg font-bold whitespace-nowrap transition hover:brightness-95';

/**
 * The same bar on every inside page: Back at the top left, Home at the top
 * right. It stays in view while the page scrolls.
 */
export default function PageNav() {
  const navigate = useNavigate();

  const goBack = () => {
    // idx counts the pages opened inside this site. At 0 there is nothing of
    // ours behind this page, so Back means the front page.
    if ((window.history.state?.idx ?? 0) > 0) navigate(-1);
    else navigate('/', { replace: true });
  };

  return (
    <nav
      aria-label="Page"
      className="sticky top-0 z-40 flex h-16 items-center justify-between px-3 md:px-6"
      style={{
        background: '#f4f7f1',
        borderBottom: '1px solid #cfdcc9',
        fontFamily: 'Arial, "Helvetica Neue", Helvetica, sans-serif',
      }}
    >
      <button type="button" onClick={goBack} className={BUTTON} style={{ background: '#4f7a5e', color: '#ffffff' }}>
        <ArrowLeft className="h-6 w-6" aria-hidden="true" />
        Back
      </button>
      <button
        type="button"
        onClick={() => navigate('/')}
        className={BUTTON}
        style={{ background: '#ffffff', color: '#2f4a3a', border: '2px solid #4f7a5e' }}
      >
        <Home className="h-5 w-5" aria-hidden="true" />
        Home
      </button>
    </nav>
  );
}
