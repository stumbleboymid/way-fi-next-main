'use client';

import { useEffect } from 'react';

export function ScrollToTop() {
  useEffect(() => {
    // Disable browser scroll restoration to prevent it from jumping back
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    // Explicitly scroll to top on mount
    window.scrollTo(0, 0);
  }, []);

  return null;
}
