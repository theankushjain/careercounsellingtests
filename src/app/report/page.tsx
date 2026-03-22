'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { Download, AlertCircle, Brain, Target, Compass, Briefcase, BookOpen } from 'lucide-react';
import { TestScores, getTopTraits, calculateAptitudeScorePercentage } from '../../lib/scoring';
import { riasecDescriptions } from '../../data/riasec';

export default function ReportPage() {
  const router = useRouter();
  const [grade, setGrade] = useState<'10' | '12' | null>(null);
  const [scores, setScores] = useState<TestScores | null>(null);
  const [logs, setLogs] = useState<Record<string, { q: string; a: string }[]> | null>(null);
  const [isClient, setIsClient] = useState(false);
  const reportRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setIsClient(true);
    const savedGrade = localStorage.getItem('sankalped_grade');
    const savedScores = localStorage.getItem('sankalped_scores');
    
    if (!savedGrade || !savedScores) {
      router.push('/dashboard');
      return;
    }

    const parsedScores: TestScores = JSON.parse(savedScores);
    
    if (!parsedScores['riasec'] || !parsedScores['multiple-intelligences'] || !parsedScores['big-five'] || !parsedScores['work-values'] || !parsedScores['learning-style'] || !parsedScores['aptitude']) {
      router.push('/dashboard');
      return;
    }

    setGrade(savedGrade as '10' | '12');
    setScores(parsedScores);
    
    const savedLogs = localStorage.getItem('sankalped_logs');
    if (savedLogs) {
      setLogs(JSON.parse(savedLogs));
    }

  }, [router]);

  const handleDownloadPdf = async () => {
    if (!reportRef.current) return;
    
    try {
      const html2pdf = (await import('html2pdf.js')).default;
      
      const opt = {
        margin:       0.5,
        filename:     `SankalpEd_Report_Class_${grade}.pdf`,
        image:        { type: 'jpeg' as const, quality: 0.98 },
        html2canvas:  { scale: 2, useCORS: true, backgroundColor: '#ffffff' },
        jsPDF:        { unit: 'in', format: 'a4', orientation: 'portrait' as const }
      };

      html2pdf().set(opt).from(reportRef.current).save();
    } catch (err) {
      console.error('Failed to generate PDF', err);
      alert('Failed to generate PDF. Please try again or print the page.');
    }
  };

  if (!isClient || !scores || !grade) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
        <main className="container flex-col justify-center" style={{ flex: 1, padding: 'var(--spacing-2xl) var(--spacing-md)', textAlign: 'center' }}>
          <p className="text-muted">Compiling your comprehensive profile...</p>
        </main>
      </div>
    );
  }

  const topRiasec = getTopTraits(scores['riasec'], 1)[0];
  const topRiasecDesc = topRiasec ? (riasecDescriptions as any)[topRiasec.trait] : { name: 'Balanced', desc: 'You show a balance of multiple traits.' };
  
  const topMi = getTopTraits(scores['multiple-intelligences'], 2);
  const topWorkValues = getTopTraits(scores['work-values'], 2);
  const topLearningStyle = getTopTraits(scores['learning-style'], 1)[0];
  const aptPercentage = calculateAptitudeScorePercentage(scores['aptitude']);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <main className="container" style={{ flex: 1, padding: 'var(--spacing-2xl) var(--spacing-md)' }}>
        <div className="flex-col-mobile justify-between" style={{ alignItems: 'flex-start', marginBottom: 'var(--spacing-xl)' }}>
          <div>
            <h1>Your Career Profile</h1>
            <p className="text-muted" style={{ marginTop: 'var(--spacing-xs)' }}>Share this data with your counsellor for personalized guidance.</p>
          </div>
          <button onClick={handleDownloadPdf} className="btn btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: 'var(--spacing-sm)' }}>
            <Download size={18} /> Download profile.pdf
          </button>
        </div>

        <div ref={reportRef} className="card" style={{ padding: 'var(--spacing-2xl)', backgroundColor: '#ffffff' }}>
          
          <div style={{ textAlign: 'center', marginBottom: 'var(--spacing-2xl)', borderBottom: '1px solid var(--border)', paddingBottom: 'var(--spacing-md)' }}>
            <h2 style={{ color: 'var(--primary)', marginBottom: 'var(--spacing-xs)' }}>SankalpEd Assessment Data</h2>
            <h4 className="text-muted" style={{ fontWeight: 500 }}>Class {grade} Student Profile</h4>
          </div>

          <div className="grid sm:grid-cols-2 grid-cols-1">
            
            <section className="card" style={{ backgroundColor: '#f8fafc', boxShadow: 'none' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-sm)', marginBottom: 'var(--spacing-md)' }}>
                <Compass size={24} color="var(--primary)" />
                <h3 style={{ margin: 0 }}>Personality Profile</h3>
              </div>
              <p style={{ fontSize: '1rem', marginBottom: 'var(--spacing-xs)' }}>Dominant Type: <strong>{topRiasecDesc?.name}</strong></p>
              <p className="text-muted" style={{ fontSize: '0.875rem' }}>{topRiasecDesc?.desc}</p>
            </section>

            <section className="card" style={{ backgroundColor: '#f8fafc', boxShadow: 'none' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-sm)', marginBottom: 'var(--spacing-md)' }}>
                <Brain size={24} color="var(--success)" />
                <h3 style={{ margin: 0 }}>Cognitive Strengths</h3>
              </div>
              <p className="text-muted" style={{ marginBottom: 'var(--spacing-sm)', fontSize: '0.875rem' }}>Top Intelligence Domains:</p>
              <div style={{ display: 'flex', gap: 'var(--spacing-xs)', flexWrap: 'wrap' }}>
                {topMi.map(m => (
                  <span key={m.trait} style={{ backgroundColor: '#fff', padding: '4px 8px', borderRadius: '4px', fontSize: '0.875rem', fontWeight: 600, border: '1px solid var(--border)' }}>{m.trait}</span>
                ))}
              </div>
            </section>

            <section className="card" style={{ backgroundColor: '#f8fafc', boxShadow: 'none' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-sm)', marginBottom: 'var(--spacing-md)' }}>
                <Briefcase size={24} color="var(--accent)" />
                <h3 style={{ margin: 0 }}>Career Motivators</h3>
              </div>
              <p className="text-muted" style={{ marginBottom: 'var(--spacing-sm)', fontSize: '0.875rem' }}>Top Work Values:</p>
              <div style={{ display: 'flex', gap: 'var(--spacing-xs)', flexWrap: 'wrap' }}>
                {topWorkValues.map(wv => (
                  <span key={wv.trait} style={{ backgroundColor: '#fff', padding: '4px 8px', borderRadius: '4px', fontSize: '0.875rem', fontWeight: 600, border: '1px solid var(--border)' }}>{wv.trait}</span>
                ))}
              </div>
            </section>

            <section className="card" style={{ backgroundColor: '#f8fafc', boxShadow: 'none' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-sm)', marginBottom: 'var(--spacing-md)' }}>
                <BookOpen size={24} color="var(--primary)" />
                <h3 style={{ margin: 0 }}>Learning Style</h3>
              </div>
              <p style={{ fontSize: '1rem', marginBottom: 'var(--spacing-xs)' }}>Primary Mode: <strong>{topLearningStyle?.trait || 'Balanced'}</strong></p>
              <p className="text-muted" style={{ fontSize: '0.875rem' }}>Identifies how you absorb academic information best (VARK method).</p>
            </section>

            <section className="card" style={{ backgroundColor: '#f8fafc', boxShadow: 'none' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-sm)', marginBottom: 'var(--spacing-md)' }}>
                <AlertCircle size={24} color="var(--warning)" />
                <h3 style={{ margin: 0 }}>Work Style (OCEAN)</h3>
              </div>
              <p className="text-muted" style={{ fontSize: '0.875rem' }}>
                This profile index identifies your capacity for high-stress environments, openness to new concepts, and overall operational adaptability.
              </p>
            </section>

            <section className="card" style={{ backgroundColor: '#f8fafc', boxShadow: 'none' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-sm)', marginBottom: 'var(--spacing-md)' }}>
                <Target size={24} color="var(--primary)" />
                <h3 style={{ margin: 0 }}>General Aptitude</h3>
              </div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 'var(--spacing-sm)', marginBottom: 'var(--spacing-xs)' }}>
                <span style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--primary)', lineHeight: 1 }}>{aptPercentage}%</span>
                <span className="text-muted" style={{ fontSize: '0.875rem' }}>Composite</span>
              </div>
              <p className="text-muted" style={{ fontSize: '0.875rem' }}>Aggregated reasoning benchmark score.</p>
            </section>

          </div>
          
          <div style={{ marginTop: 'var(--spacing-2xl)', borderTop: '1px solid var(--border)', paddingTop: 'var(--spacing-md)', textAlign: 'center' }}>
            <p style={{ color: 'var(--text-light)', fontSize: '0.75rem' }}>
              This data report is to be analyzed by a certified educational counsellor. It is not a definitive career prescription.
            </p>
          </div>

          {logs && (
            <div style={{ marginTop: 'var(--spacing-2xl)', paddingTop: 'var(--spacing-2xl)', borderTop: '2px dashed var(--border)' }}>
              <h3 style={{ marginBottom: 'var(--spacing-lg)', color: 'var(--primary)' }}>Appendix: Raw Assessment Responses</h3>
              
              <div className="flex-col" style={{ gap: 'var(--spacing-xl)' }}>
                {Object.entries(logs).map(([testId, testLogs], i) => (
                  <div key={testId} style={{ backgroundColor: '#f8fafc', padding: 'var(--spacing-lg)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)' }}>
                    <h4 style={{ textTransform: 'capitalize', marginBottom: 'var(--spacing-md)', color: 'var(--text-main)' }}>{testId.replace('-', ' ')} Responses</h4>
                    <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                      {testLogs.map((log, idx) => (
                        <li key={idx} style={{ marginBottom: 'var(--spacing-sm)', fontSize: '0.875rem' }}>
                          <span style={{ fontWeight: 600, color: 'var(--text-muted)' }}>Q: </span> {log.q}<br />
                          <span style={{ fontWeight: 600, color: 'var(--primary)' }}>A: </span> {log.a}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>
      </main>
    </div>
  );
}
