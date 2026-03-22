'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { CheckCircle, Lock, PlayCircle } from 'lucide-react';
import { TestScores } from '../../lib/scoring';

const tests = [
  { id: 'riasec', title: 'Personality Type (RIASEC)', desc: 'Discover your Holland Code personality type.' },
  { id: 'multiple-intelligences', title: 'Multiple Intelligences', desc: 'Find your cognitive strengths (Logical, Spatial, etc).' },
  { id: 'big-five', title: 'Work Style (Big Five)', desc: 'Understand your adaptability and stress management.' },
  { id: 'work-values', title: 'Career Motivators', desc: 'Identify your primary work values (e.g., Independence, Financial).' },
  { id: 'learning-style', title: 'Learning Style (VARK)', desc: 'Find out how you absorb information best.' },
  { id: 'aptitude', title: 'Cognitive Aptitude', desc: 'Measure numerical, verbal, and logical reasoning.' },
];

export default function Dashboard() {
  const [grade, setGrade] = useState<'10' | '12' | null>(null);
  const [scores, setScores] = useState<TestScores>({});
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    const savedGrade = localStorage.getItem('sankalped_grade');
    if (savedGrade === '10' || savedGrade === '12') {
      setGrade(savedGrade);
    }
    const savedScores = localStorage.getItem('sankalped_scores');
    if (savedScores) {
      setScores(JSON.parse(savedScores));
    }
  }, []);

  const handleGradeSelect = (g: '10' | '12') => {
    setGrade(g);
    localStorage.setItem('sankalped_grade', g);
  };

  const getTestStatus = (testId: keyof TestScores) => {
    if (scores[testId]) return 'completed';
    return 'pending';
  };

  const allCompleted = tests.every(t => getTestStatus(t.id as keyof TestScores) === 'completed');

  if (!isClient) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
        <main className="container flex-col justify-center" style={{ flex: 1, padding: 'var(--spacing-2xl) var(--spacing-md)', textAlign: 'center' }}>
          <p className="text-muted">Loading your dashboard...</p>
        </main>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <main className="container flex-col justify-center" style={{ flex: 1, padding: 'var(--spacing-2xl) var(--spacing-md)' }}>
        
        {!grade ? (
          <div style={{ maxWidth: '600px', margin: '0 auto', textAlign: 'center' }}>
            <h1 style={{ marginBottom: 'var(--spacing-md)' }}>Welcome to Your Assessment</h1>
            <p className="text-muted" style={{ marginBottom: 'var(--spacing-xl)', fontSize: '1.125rem' }}>
              Please select your current grade to personalize your testing experience to the Indian curriculum.
            </p>
            <div className="flex-col-mobile" style={{ gap: 'var(--spacing-lg)', justifyContent: 'center' }}>
              <button className="card" onClick={() => handleGradeSelect('10')} style={{ flex: 1, cursor: 'pointer', textAlign: 'center', border: '1px solid var(--primary)', backgroundColor: 'var(--surface)' }}>
                <h2 style={{ color: 'var(--primary)', marginBottom: 'var(--spacing-xs)' }}>Class 10</h2>
                <p className="text-muted" style={{ fontSize: '0.875rem' }}>Stream Selection (PCM, PCB, etc.)</p>
              </button>
              <button className="card" onClick={() => handleGradeSelect('12')} style={{ flex: 1, cursor: 'pointer', textAlign: 'center', border: '1px solid var(--accent)', backgroundColor: 'var(--surface)' }}>
                <h2 style={{ color: 'var(--accent)', marginBottom: 'var(--spacing-xs)' }}>Class 12</h2>
                <p className="text-muted" style={{ fontSize: '0.875rem' }}>Degree Selection (B.Tech, B.Com, etc.)</p>
              </button>
            </div>
          </div>
        ) : (
          <div style={{ maxWidth: '800px', margin: '0 auto', width: '100%' }}>
            <div className="flex-col-mobile justify-between" style={{ alignItems: 'flex-start', marginBottom: 'var(--spacing-xl)' }}>
              <div>
                <h1>Your Test Modules</h1>
                <p className="text-muted" style={{ marginTop: 'var(--spacing-xs)' }}>Targeting Class {grade} Guidance Paths</p>
              </div>
              <button 
                onClick={() => setGrade(null)} 
                className="btn btn-secondary" 
                style={{ padding: '0.5rem 1rem', fontSize: '0.875rem', marginTop: 'var(--spacing-sm)' }}
              >
                Change Grade
              </button>
            </div>

            <div className="flex-col" style={{ gap: 'var(--spacing-md)' }}>
              {tests.map(test => {
                const status = getTestStatus(test.id as keyof TestScores);
                const isCompleted = status === 'completed';

                return (
                  <div key={test.id} className="card flex-col-mobile justify-between" style={{ padding: 'var(--spacing-lg)' }}>
                    <div>
                      <h3 style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-xs)', marginBottom: 'var(--spacing-xs)' }}>
                        {test.title}
                        {isCompleted && <CheckCircle size={20} color="var(--success)" />}
                      </h3>
                      <p className="text-muted" style={{ fontSize: '0.875rem' }}>{test.desc}</p>
                    </div>
                    {isCompleted ? (
                      <button className="btn btn-secondary" disabled style={{ color: 'var(--success)', borderColor: 'var(--success)', marginTop: 'var(--spacing-sm)' }}>
                        Completed
                      </button>
                    ) : (
                      <Link href={`/assessment/${test.id}`} className="btn btn-primary" style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-sm)', padding: '0.5rem 1rem', marginTop: 'var(--spacing-sm)' }}>
                        <PlayCircle size={18} /> Start Module
                      </Link>
                    )}
                  </div>
                );
              })}
            </div>

            <div style={{ marginTop: 'var(--spacing-2xl)', textAlign: 'center', padding: 'var(--spacing-lg)', backgroundColor: 'var(--surface)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)' }}>
              <Link 
                href={allCompleted ? '/report' : '#'} 
                className={`btn ${allCompleted ? 'btn-primary' : 'btn-disabled'}`}
                style={{ width: '100%', maxWidth: '300px' }}
                onClick={(e) => {
                  if (!allCompleted) {
                    e.preventDefault();
                    alert("Please complete all 6 modules before unlocking your customized report.");
                  }
                }}
              >
                {!allCompleted && <Lock size={18} style={{ marginRight: '8px' }} />}
                {allCompleted ? 'View Final Report' : 'Generate Report'}
              </Link>
              {!allCompleted && <p className="text-muted" style={{ marginTop: 'var(--spacing-sm)', fontSize: '0.875rem' }}>Complete all modules to unlock your personalized career blueprint.</p>}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
