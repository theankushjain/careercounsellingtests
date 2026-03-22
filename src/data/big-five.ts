export type BigFiveTrait = 'Openness' | 'Conscientiousness' | 'Extraversion' | 'Agreeableness' | 'Neuroticism';

export interface B5Question {
  id: string;
  text: string;
  trait: BigFiveTrait;
  reverse: boolean; // if true, scoring is inverted
  explanation?: string;
}

export const bigFiveQuestions: B5Question[] = [
  { id: 'b5_1', text: 'I have a rich vocabulary and a vivid imagination.', trait: 'Openness', reverse: false, explanation: 'Example: You enjoy exploring abstract philosophical concepts or trying out highly unusual artistic hobbies.' },
  { id: 'b5_2', text: 'I am always prepared and pay attention to details.', trait: 'Conscientiousness', reverse: false, explanation: 'Example: You rarely submit assignments late and you always double-check your work for small errors.' },
  { id: 'b5_3', text: 'I feel comfortable around people and talk to a lot of different people at parties.', trait: 'Extraversion', reverse: false, explanation: 'Example: You gain energy from large group discussions rather than feeling drained by them.' },
  { id: 'b5_4', text: 'I sympathize with others\' feelings and take time out for others.', trait: 'Agreeableness', reverse: false, explanation: 'Example: You often put the needs of your project group ahead of your own convenience to ensure everyone is happy.' },
  { id: 'b5_5', text: 'I get stressed out easily and worry about things.', trait: 'Neuroticism', reverse: false, explanation: 'Example: You find it difficult to relax before an exam, even if you have studied extensively for it.' },
  { id: 'b5_6', text: 'I prefer to stick to things I know rather than trying new things.', trait: 'Openness', reverse: true, explanation: 'Example: You prefer eating at your favorite restaurant rather than risking trying food from a culture you have never experienced.' },
];
