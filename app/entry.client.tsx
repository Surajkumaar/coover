import {RemixBrowser} from '@remix-run/react';
import {hydrateRoot} from 'react-dom/client';

if (!window.location.origin.includes('webcache.googleusercontent.com')) {
  hydrateRoot(
    document,
    <RemixBrowser />,
    {
      onRecoverableError: (error) => {
        // Suppress hydration warnings caused by browser extensions
        if (error.message.includes('Hydration') || error.message.includes('hydrat')) {
          console.warn('Hydration mismatch (likely browser extension):', error.message);
        } else {
          console.error(error);
        }
      },
    },
  );
}
