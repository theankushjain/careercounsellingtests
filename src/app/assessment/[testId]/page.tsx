'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { use } from 'react';
import ProgressBar from '../../../components/ProgressBar';
import { riasecQuestions } from '../../../data/riasec';
import { miQuestions } from '../../../data/multiple-intelligences';
import { bigFiveQuestions } from '../../../data/big-five';
import { aptitudeQuestions } from '../../../data/aptitude';
import { workValueQuestions } from '../../../data/work-values';
import { learningStyleQuestions } from '../../../data/learning-style';

export default function AssessmentPage({ params }: { params: Promise<{ testId: string }> }) {
  const router = useRouter();
  const { testId } = use(params);
  
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [rawLog, setRawLog] = useState<{ q: string; a: string }[]>([]);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  let questions: any[] = [];
  let testTitle = '';
  let testType = '';

  switch (testId) {
    case 'riasec':
      questions = riasecQuestions;
      testTitle = 'Holland Codes Assessment';
      testType = 'likert';
      break;
    case 'multiple-intelligences':
      questions = miQuestions;
      testTitle = 'Multiple Intelligences';
      testType = 'likert';
      break;
    case 'big-five':
      questions = bigFiveQuestions;
      testTitle = 'Big Five Personality';
      testType = 'likert';
      break;
    case 'work-values':
      questions = workValueQuestions;
      testTitle = 'Career Motivators';
      testType = 'likert';
      break;
    case 'learning-style':
      questions = learningStyleQuestions;
      testTitle = 'Learning Style (VARK)';
      testType = 'likert';
      break;
    case 'aptitude':
      questions = aptitudeQuestions;
      testTitle = 'Cognitive Aptitude';
      testType = 'mcq';
      break;
  }

  if (!isClient) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
        <main className="container" style={{ flex: 1, padding: 'var(--spacing-2xl) var(--spacing-md)', textAlign: 'center' }}>
          <p className="text-muted">Loading module...</p>
        </main>
      </div>
    );
  }
  
  if (questions.length === 0) {
    return <div className="container" style={{ padding: 'var(--spacing-xl)' }}>Test not found.</div>;
  }

  const currentQuestion = questions[currentIndex];
  const likertOptions = [
    { value: 1, label: 'Strongly Disagree' },
    { value: 2, label: 'Disagree' },
    { value: 3, label: 'Neutral' },
    { value: 4, label: 'Agree' },
    { value: 5, label: 'Strongly Agree' },
  ];

  const handleAnswer = (value: number | string) => {
    const traitOrCategory = currentQuestion.trait || currentQuestion.category;
    let scoreToAdd = 0;
    let answerLabel = '';
    
    if (testType === 'likert') {
      scoreToAdd = currentQuestion.reverse ? (6 - (value as number)) : (value as number);
      answerLabel = likertOptions.find(o => o.value === value)?.label || '';
    } else if (testType === 'mcq') {
      scoreToAdd = currentQuestion.correctOptionId === value ? 1 : 0;
      answerLabel = currentQuestion.options.find((o: any) => o.id === value)?.text || '';
    }

    setAnswers(prev => ({
      ...prev,
      [traitOrCategory]: (prev[traitOrCategory] || 0) + scoreToAdd
    }));

    const newLogEntry = { q: currentQuestion.text, a: answerLabel };
    setRawLog(prev => [...prev, newLogEntry]);

    if (currentIndex < questions.length - 1) {
      setCurrentIndex(prev => prev + 1);
    } else {
      const savedScores = JSON.parse(localStorage.getItem('sankalped_scores') || '{}');
      let finalTestScore = { ...answers, [traitOrCategory]: (answers[traitOrCategory] || 0) + scoreToAdd };
      
      savedScores[testId] = finalTestScore;
      localStorage.setItem('sankalped_scores', JSON.stringify(savedScores));
      
      const savedLogs = JSON.parse(localStorage.getItem('sankalped_logs') || '{}');
      savedLogs[testId] = [...rawLog, newLogEntry];
      localStorage.setItem('sankalped_logs', JSON.stringify(savedLogs));

      router.push('/dashboard');
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <main className="container" style={{ flex: 1, padding: 'var(--spacing-2xl) var(--spacing-md)', maxWidth: '800px', margin: '0 auto', width: '100%' }}>
        <h1 style={{ marginBottom: 'var(--spacing-lg)', textAlign: 'center' }}>{testTitle}</h1>
        
        <ProgressBar current={currentIndex + 1} total={questions.length} />

        <div className="card text-center" style={{ marginTop: 'var(--spacing-xl)', display: 'flex', flexDirection: 'column', gap: 'var(--spacing-xl)' }}>
          <div className="flex-col" style={{ gap: 'var(--spacing-sm)' }}>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 600, margin: 0 }}>{currentQuestion.text}</h2>
            {currentQuestion.explanation && (
              <p className="text-muted" style={{ fontSize: '0.9rem', backgroundColor: 'var(--background)', padding: 'var(--spacing-sm)', borderRadius: 'var(--radius-sm)' }}>
                {currentQuestion.explanation}
              </p>
            )}
          </div>
          
          <div className="flex-col" style={{ gap: 'var(--spacing-sm)' }}>
            {testType === 'likert' ? (
              likertOptions.map((opt) => (
                <button
                  key={opt.value}
                  className="btn btn-secondary"
                  onClick={() => handleAnswer(opt.value)}
                  style={{ padding: '1rem', justifyContent: 'flex-start', textAlign: 'left', width: '100%' }}
                >
                  {opt.label}
                </button>
              ))
            ) : (
              currentQuestion.options.map((opt: any) => (
                <button
                  key={opt.id}
                  className="btn btn-secondary"
                  onClick={() => handleAnswer(opt.id)}
                  style={{ padding: '1rem', justifyContent: 'flex-start', textAlign: 'left', width: '100%' }}
                >
                  {opt.text}
                </button>
              ))
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
