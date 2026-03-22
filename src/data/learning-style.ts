export type LearningStyle = 'Visual' | 'Auditory' | 'ReadWrite' | 'Kinesthetic';

export interface LearningStyleQuestion {
  id: string;
  text: string;
  trait: LearningStyle;
  explanation?: string;
}

export const learningStyleQuestions: LearningStyleQuestion[] = [
  // Visual
  { id: 'ls1', text: 'I learn best when a teacher uses diagrams, charts, or maps.', trait: 'Visual', explanation: 'Tip: Visualizing information helps you remember it better than just hearing it.' },
  { id: 'ls2', text: 'I often use distinct colors and highlighters to organize my notes.', trait: 'Visual', explanation: 'Tip: Color-coding helps your brain categorize and recall data.' },
  
  // Auditory
  { id: 'ls3', text: 'I prefer listening to a lecture or podcast over reading a textbook.', trait: 'Auditory', explanation: 'Tip: You absorb information best through sound and spoken word.' },
  { id: 'ls4', text: 'I find it helpful to read my notes aloud to myself when studying.', trait: 'Auditory', explanation: 'Tip: Hearing yourself speak reinforces the concepts in your memory.' },
  
  // ReadWrite
  { id: 'ls5', text: 'I learn best by reading articles, books, and written handouts.', trait: 'ReadWrite', explanation: 'Tip: Text-based input is your strongest learning medium.' },
  { id: 'ls6', text: 'I like to rewrite my notes into detailed summaries before an exam.', trait: 'ReadWrite', explanation: 'Tip: The physical act of writing things down helps you process information.' },
  
  // Kinesthetic
  { id: 'ls7', text: 'I understand scientific concepts much better after doing a lab experiment.', trait: 'Kinesthetic', explanation: 'Tip: You are a hands-on learner. Doing is better than watching for you.' },
  { id: 'ls8', text: 'I find it hard to sit still for long periods while studying.', trait: 'Kinesthetic', explanation: 'Tip: You prefer active learning, building models, or taking frequent movement breaks.' },
];
