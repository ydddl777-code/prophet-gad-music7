import React, { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { BackButtons } from './SiteFrame';

/** Every inside page: a big green Back button at each side, and Home on top. */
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

  return <BackButtons onBack={goBack} onHome={() => navigate('/')} />;
}
