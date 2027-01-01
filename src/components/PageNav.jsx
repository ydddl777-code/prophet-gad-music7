import React, { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, Home } from 'lucide-react';

/**
 * The same bar on every inside page: a big green Back button in the center,
 * easy to find for older visitors, and Home at the right. It stays in view
 * while the page scrolls.
 */
export default function PageNav() {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  // Every page opens at its top.
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  const goBack = () => {
    // idx counts the pages opened inside this site. At 0 there is nothing of
    // ours behind this page, so Back means the front page.
    if ((window.history.state?.idx ?? 0) > 0) navigate(-1);
    else navigate('/', { replace: true });
  };

  return (
    <nav
      aria-label="Page"
      className="sticky top-0 z-40 grid h-20 grid-cols-[1fr_auto_1fr] items-center px-2 md:px-6"
      style={{
        background: '#f4f7f1',
        borderBottom: '1px solid #cfdcc9',
        fontFamily: 'Arial, "Helvetica Neue", Helvetica, sans-serif',
      }}
    >
      <button
        type="button"
        onClick={goBack}
        className="col-start-2 inline-flex h-[60px] items-center gap-3 whitespace-nowrap rounded-full pl-7 pr-9 text-[26px] font-bold transition hover:brightness-95"
        style={{ background: '#4f7a5e', color: '#ffffff', boxShadow: '0 4px 14px rgba(47,74,58,0.30)' }}
      >
        <ArrowLeft className="h-9 w-9" strokeWidth={3} aria-hidden="true" />
        Back
      </button>
      <button
        type="button"
        onClick={() => navigate('/')}
        className="justify-self-end inline-flex h-12 items-center gap-2 whitespace-nowrap rounded-full px-3 text-lg font-bold transition hover:brightness-95 sm:px-5"
        style={{ background: '#ffffff', color: '#2f4a3a', border: '2px solid #4f7a5e' }}
      >
        <Home className="hidden h-5 w-5 sm:block" aria-hidden="true" />
        Home
      </button>
    </nav>
  );
}
