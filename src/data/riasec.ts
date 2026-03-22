export type RiasecTrait = 'R' | 'I' | 'A' | 'S' | 'E' | 'C';

export interface Question {
  id: string;
  text: string;
  trait: RiasecTrait;
  explanation?: string;
}

export const riasecQuestions: Question[] = [
  // Realistic
  { id: 'r1', text: 'I enjoy working with tools or machines.', trait: 'R', explanation: 'Example: You like fixing bicycles, building models, or writing code.' },
  { id: 'r2', text: 'I like repairing things that are broken.', trait: 'R', explanation: 'Example: When an appliance breaks, you prefer to open it up and see if you can fix it instead of throwing it away immediately.' },
  // Investigative
  { id: 'i1', text: 'I enjoy reading scientific articles and journals.', trait: 'I', explanation: 'Example: You regularly browse through science magazines or watch documentaries about space, nature, or technology.' },
  { id: 'i2', text: 'I like analyzing data to find patterns or solutions.', trait: 'I', explanation: 'Example: You enjoy looking at statistics, solving riddles, or conducting chemistry experiments in a lab.' },
  // Artistic
  { id: 'a1', text: 'I enjoy expressing myself through art, music, or writing.', trait: 'A', explanation: 'Example: You spend your free time drawing, painting, playing an instrument, or keeping a creative journal.' },
  { id: 'a2', text: 'I prefer work that allows me to be creative and original.', trait: 'A', explanation: 'Example: You dislike highly strict instructions and prefer assignments where you can add your own unique design or flair.' },
  // Social
  { id: 's1', text: 'I like helping people solve their personal problems.', trait: 'S', explanation: 'Example: Friends often come to you when they are upset because you are a good, empathetic listener.' },
  { id: 's2', text: 'I enjoy teaching or training others.', trait: 'S', explanation: 'Example: You find it deeply rewarding when you tutor a classmate and see them finally understand a difficult concept.' },
  // Enterprising
  { id: 'e1', text: 'I like to lead and persuade others to my point of view.', trait: 'E', explanation: 'Example: You enjoy leading group projects, taking charge in debates, or running for student council.' },
  { id: 'e2', text: 'I enjoy starting and managing my own business projects.', trait: 'E', explanation: 'Example: You enjoy organizing fundraisers, planning events, or figuring out how to make money from your hobbies.' },
  // Conventional
  { id: 'c1', text: 'I prefer highly organized and structured work environments.', trait: 'C', explanation: 'Example: You prefer it when teachers give you a very clear rubric and exact requirements for an assignment.' },
  { id: 'c2', text: 'I enjoy keeping detailed records and maintaining accuracy.', trait: 'C', explanation: 'Example: You keep your notes perfectly color-coded or enjoy organizing data sets sequentially in Excel.' },
];

export const riasecDescriptions = {
  R: { name: 'Realistic', desc: 'Doers. Prefer practical, hands-on problems and solutions.' },
  I: { name: 'Investigative', desc: 'Thinkers. Prefer working with ideas, investigating and observing.' },
  A: { name: 'Artistic', desc: 'Creators. Prefer unstructured situations with opportunities for self-expression.' },
  S: { name: 'Social', desc: 'Helpers. Prefer working with people to enlighten, inform, help, train, or cure them.' },
  E: { name: 'Enterprising', desc: 'Persuaders. Prefer influencing, persuading, and leading others.' },
  C: { name: 'Conventional', desc: 'Organizers. Prefer working with data, structured environments, and clear rules.' },
};
