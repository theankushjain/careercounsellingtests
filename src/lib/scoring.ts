import { riasecQuestions } from '../data/riasec';
import { miQuestions } from '../data/multiple-intelligences';
import { bigFiveQuestions } from '../data/big-five';
import { aptitudeQuestions } from '../data/aptitude';

// Scores object structure for localStorage
export interface TestScores {
  'riasec'?: Record<string, number>; // Record of trait -> score
  'multiple-intelligences'?: Record<string, number>;
  'big-five'?: Record<string, number>;
  'work-values'?: Record<string, number>;
  'learning-style'?: Record<string, number>;
  'aptitude'?: Record<string, number>; // Record of category -> score
}

// Simple logic: we just aggregate scores.
// RIASEC, MI: Count of answers (assuming yes/no or Likert). For simplicity, we just pass the traits clicked or sum values.
// Here we provide helper functions to extract the top traits

export const getTopTraits = (scores: Record<string, number> | undefined, count: number = 3) => {
  if (!scores) return [];
  return Object.entries(scores)
    .sort((a, b) => b[1] - a[1])
    .slice(0, count)
    .map(entry => ({ trait: entry[0], score: entry[1] }));
};

export const calculateAptitudeScorePercentage = (scores: Record<string, number> | undefined) => {
  if (!scores) return 0;
  // Assume each score value is 1 for correct. Max correct is length of category questions.
  const totalCorrect = Object.values(scores).reduce((a, b) => a + b, 0);
  const totalQuestions = aptitudeQuestions.length;
  return Math.round((totalCorrect / totalQuestions) * 100);
};
