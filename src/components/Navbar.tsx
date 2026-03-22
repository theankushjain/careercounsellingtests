'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function Navbar() {
  const router = useRouter();

  const handleRestart = () => {
    if (confirm('Are you sure you want to completely clear all local cache and restart?')) {
      localStorage.removeItem('sankalped_grade');
      localStorage.removeItem('sankalped_scores');
      localStorage.removeItem('sankalped_logs');
      // If there are any other local storage items, clear them here or just clear all
      // localStorage.clear();
      router.push('/');
    }
  };

  return (
    <header style={{
      position: 'sticky',
      top: 0,
      backgroundColor: 'var(--surface)',
      borderBottom: '1px solid var(--border)',
      zIndex: 100,
      padding: 'var(--spacing-md) 0'
    }}>
      <div className="container flex-col-mobile justify-between" style={{ padding: '0 var(--spacing-md)' }}>
        <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-sm)', textDecoration: 'none' }}>
          <div style={{
            width: '32px',
            height: '32px',
            backgroundColor: 'var(--primary)',
            borderRadius: 'var(--radius-sm)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white',
            fontWeight: 'bold',
            fontSize: '1.2rem'
          }}>S</div>
          <span style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--text-main)' }}>
            SankalpEd
          </span>
        </Link>
        <nav style={{ display: 'flex', gap: 'var(--spacing-md)', alignItems: 'center', flexWrap: 'wrap' }}>
          <button 
            onClick={handleRestart} 
            style={{ 
              fontWeight: 500, 
              color: 'var(--warning)', 
              background: 'none', 
              border: 'none', 
              cursor: 'pointer', 
              fontSize: '1rem',
              padding: '0.5rem'
            }}
          >
            Clear Data & Restart
          </button>
          <Link href="/dashboard" className="btn btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.875rem' }}>
            Dashboard
          </Link>
        </nav>
      </div>
    </header>
  );
}
