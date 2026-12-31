'use client';

import { useEffect } from 'react';
import { shellMarkup } from './shell-markup';

// Order matters: dashboard.js calls functions defined by the others.
const SCRIPTS = ['boards', 'workflows', 'memory', 'seo', 'experimental-data', 'experimental', 'dashboard'];
const shell = { __html: shellMarkup };

export default function LegacyDashboard() {
  useEffect(() => {
    // The scripts declare globals, so they must run only once per page load.
    if (window.__coliftLoaded) return;
    window.__coliftLoaded = true;
    window.dispatchEvent(new Event('coliftready'));

    for (const name of SCRIPTS) {
      const script = document.createElement('script');
      script.src = `/legacy/${name}.js`;
      script.async = false; // run in insertion order
      document.body.append(script);
    }
  }, []);

  return <div style={{ display: 'contents' }} dangerouslySetInnerHTML={shell} />;
}
