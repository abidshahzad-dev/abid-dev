'use client';

import { useEffect } from 'react';

/** Saves the site on the visitor's device, so every page opens without internet after a first visit. */
export function OfflineSupport() {
  useEffect(() => {
    // The service worker is made by `npm run build`; in development it would only serve old pages.
    if (process.env.NODE_ENV !== 'production' || !('serviceWorker' in navigator)) return;
    const { connection } = navigator as Navigator & { connection?: { saveData?: boolean } };
    if (connection?.saveData) return;
    const register = () => {
      navigator.serviceWorker.register('/sw.js', { updateViaCache: 'none' }).catch((error) => console.warn('Offline copy not saved', error));
    };
    // After the page has loaded, so saving the rest never slows the first visit.
    if (document.readyState === 'complete') {
      register();
      return;
    }
    window.addEventListener('load', register);
    return () => window.removeEventListener('load', register);
  }, []);

  return null;
}
