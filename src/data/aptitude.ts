export type AptitudeCategory = 'Numerical' | 'Verbal' | 'Logical';

export interface AptitudeQuestion {
  id: string;
  text: string;
  category: AptitudeCategory;
  options: { id: string; text: string }[];
  correctOptionId: string;
  explanation?: string;
}

export const aptitudeQuestions: AptitudeQuestion[] = [
  {
    id: 'apt1',
    text: 'What is 15% of 80?',
    category: 'Numerical',
    options: [
      { id: 'o1', text: '10' },
      { id: 'o2', text: '12' },
      { id: 'o3', text: '15' },
      { id: 'o4', text: '18' },
    ],
    correctOptionId: 'o2',
    explanation: 'Tip: To find 15%, you can find 10% (which is 8) and add half of that (which is 4) to get 12.'
  },
  {
    id: 'apt2',
    text: 'Choose the word most similar in meaning to "Abundant".',
    category: 'Verbal',
    options: [
      { id: 'o1', text: 'Scarce' },
      { id: 'o2', text: 'Plentiful' },
      { id: 'o3', text: 'Tired' },
      { id: 'o4', text: 'Heavy' },
    ],
    correctOptionId: 'o2',
    explanation: 'Tip: "Abundant" means existing or available in large quantities. "Plentiful" is the closest match.'
  },
  {
    id: 'apt3',
    text: 'If A is taller than B, and B is taller than C. Who is the tallest?',
    category: 'Logical',
    options: [
      { id: 'o1', text: 'A' },
      { id: 'o2', text: 'B' },
      { id: 'o3', text: 'C' },
      { id: 'o4', text: 'Cannot be determined' },
    ],
    correctOptionId: 'o1',
    explanation: 'Tip: Create a visual sequence in your head. A > B and B > C, therefore A > B > C. A is the tallest.'
  },
];
