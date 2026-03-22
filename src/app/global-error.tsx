'use client';

import { useEffect } from 'react';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Global Error Caught:", error);
  }, [error]);

  return (
    <html>
      <body>
        <div style={{ padding: '2rem', textAlign: 'center', backgroundColor: '#ffe6e6', minHeight: '100vh', color: 'red' }}>
          <h2>SankalpEd Critical Error</h2>
          <pre style={{ textAlign: 'left', backgroundColor: '#fff', padding: '1rem', border: '1px solid red', overflowX: 'auto' }}>
            {error.message || 'An unknown framework error occurred during client-side navigation.'}
          </pre>
          <button onClick={() => window.location.href = '/'} style={{ padding: '1rem 2rem', marginTop: '1rem', cursor: 'pointer' }}>
            Force Reload Application
          </button>
        </div>
      </body>
    </html>
  );
}
