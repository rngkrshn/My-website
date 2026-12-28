'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { countAction, countPage, excluded } from './metrics';

export default function Traffic() {
  const path = usePathname();
  const [off, setOff] = useState(false);
  const [error, setError] = useState(false);
  useEffect(() => {
    setOff(excluded());
    const visible = () => { if (!document.hidden) countPage(path); };
    const restore = (e: PageTransitionEvent) => { if (e.persisted) countPage(path, true); };
    visible();
    document.addEventListener('visibilitychange', visible);
    window.addEventListener('pageshow', restore);
    document.addEventListener('click', countAction, true);
    return () => {
      document.removeEventListener('visibilitychange', visible);
      window.removeEventListener('pageshow', restore);
      document.removeEventListener('click', countAction, true);
    };
  }, [path]);
  function toggle() {
    try {
      localStorage.setItem('sk-portfolio.exclude', off ? '0' : '1');
      setOff(!off);
      setError(false);
    } catch { setError(true); }
  }
  return <details style={{marginTop:28,fontSize:'0.9rem',color:'var(--muted)'}}>
    <summary style={{cursor:'pointer'}}>Visitor privacy</summary>
    <p>This site counts views, demo use, paper clicks and broad referral categories through Google Apps Script.
    It saves the last visit date for each item in this browser to estimate readership. No names or visitor IDs are sent.
    Do Not Track and Global Privacy Control are respected.</p>
    <button type="button" onClick={toggle} style={{marginTop:8,cursor:'pointer',font:'inherit'}}>
      {off ? 'Resume counting my visits' : 'Exclude this browser from counts'}
    </button>
    {error && <p role="alert">This browser blocked saving your preference.</p>}
  </details>;
}
