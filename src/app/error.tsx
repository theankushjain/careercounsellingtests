'use client';

import { useEffect } from 'react';

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("App Error caught:", error);
  }, [error]);

  return (
    <div style={{ padding: '2rem', textAlign: 'center', backgroundColor: '#ffe6e6', minHeight: '100vh', color: 'red' }}>
      <h2>Oops! Application Error</h2>
      <p>A rendering error caused a crash during navigation.</p>
      <pre style={{ textAlign: 'left', backgroundColor: '#fff', padding: '1rem', border: '1px solid red', overflowX: 'auto', color: 'black' }}>
        {error.message || JSON.stringify(error)}
      </pre>
      <p style={{ marginTop: '1rem', color: '#666' }}>Error Digest: {error.digest}</p>
      
      <button
        className="btn btn-primary"
        onClick={() => {
          // Attempt to recover by reloading natively, destroying the broken state
          window.location.reload();
        }}
        style={{ padding: '1rem 2rem', marginTop: '1rem', cursor: 'pointer', backgroundColor: 'red', color: 'white', border: 'none' }}
      >
        Force Reload Page
      </button>
    </div>
  );
}
