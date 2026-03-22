export type MITrait = 'Linguistic' | 'Logical' | 'Spatial' | 'Bodily' | 'Musical' | 'Interpersonal' | 'Intrapersonal' | 'Naturalist';

export interface MIQuestion {
  id: string;
  text: string;
  trait: MITrait;
  explanation?: string;
}

export const miQuestions: MIQuestion[] = [
  { id: 'mi1', text: 'I find it easy to express my thoughts clearly in writing or speaking.', trait: 'Linguistic', explanation: 'Example: You enjoy writing essays, keeping a journal, or participating in debates.' },
  { id: 'mi2', text: 'I enjoy solving complex math problems or logic puzzles.', trait: 'Logical', explanation: 'Example: You like playing sudoku, coding, or figuring out how machines work step-by-step.' },
  { id: 'mi3', text: 'I am good at reading maps and visualizing 3D objects.', trait: 'Spatial', explanation: 'Example: You can easily pack the trunk of a car efficiently or draw objects from memory with accurate proportions.' },
  { id: 'mi4', text: 'I learn best when I can move around and use my hands.', trait: 'Bodily', explanation: 'Example: You prefer practical sports, drama, dancing, or hands-on science experiments over sitting through a lecture.' },
  { id: 'mi5', text: 'I frequently listen to music and can easily remember melodies.', trait: 'Musical', explanation: 'Example: You often spot when a singer is off-key, or you find yourself tapping to the rhythm of a song in your head.' },
  { id: 'mi6', text: 'I am good at understanding how others feel and resolving conflicts.', trait: 'Interpersonal', explanation: 'Example: Friends often come to you for advice because you are a good listener and can mediate arguments.' },
  { id: 'mi7', text: 'I am highly aware of my own goals, strengths, and weaknesses.', trait: 'Intrapersonal', explanation: 'Example: You prefer working alone, understand your own emotional triggers, and regularly set personal goals.' },
  { id: 'mi8', text: 'I enjoy spending time outdoors observing nature and animals.', trait: 'Naturalist', explanation: 'Example: You are fascinated by weather patterns, identifying bird species, or gardening.' },
];
