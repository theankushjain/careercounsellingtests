export type WorkValue = 'Independence' | 'Financial' | 'Helping' | 'Status' | 'Creativity' | 'Security';

export interface WorkValueQuestion {
  id: string;
  text: string;
  trait: WorkValue;
  explanation?: string;
}

export const workValueQuestions: WorkValueQuestion[] = [
  // Independence
  { id: 'wv1', text: 'I prefer to work on my own schedule rather than a fixed 9-to-5.', trait: 'Independence', explanation: 'Tip: You value freedom in how and when you complete your tasks.' },
  { id: 'wv2', text: 'Being my own boss is an important career goal for me.', trait: 'Independence', explanation: 'Tip: You want to make your own decisions without waiting for approval from others.' },
  
  // Financial
  { id: 'wv3', text: 'Earning a high salary is my primary motivation when choosing a career.', trait: 'Financial', explanation: 'Tip: You want a career that guarantees wealth and high financial compensation.' },
  { id: 'wv4', text: 'I am willing to take big risks if it means I can make a lot of money.', trait: 'Financial', explanation: 'Tip: Financial gain is more important to you than comfort or stability.' },
  
  // Helping
  { id: 'wv5', text: 'My career must directly improve the lives of other people.', trait: 'Helping', explanation: 'Tip: You want to feel like your daily work is making the world a better place.' },
  { id: 'wv6', text: 'I want to be involved in charitable or social work.', trait: 'Helping', explanation: 'Tip: Helping marginalized or needy individuals is very rewarding to you.' },
  
  // Status
  { id: 'wv7', text: 'I want a job title that commands respect in society.', trait: 'Status', explanation: 'Tip: Prestige, recognition, and public respect are important to you.' },
  { id: 'wv8', text: 'It is important to me that my family is proud of the prestige of my career.', trait: 'Status', explanation: 'Tip: You want external validation and societal approval for your work.' },
  
  // Creativity
  { id: 'wv9', text: 'I need a job where I can constantly invent or design new things.', trait: 'Creativity', explanation: 'Tip: Routine work bores you; you want to consistently innovate.' },
  { id: 'wv10', text: 'I want to be recognized for my original ideas.', trait: 'Creativity', explanation: 'Tip: You value brainstorming, out-of-the-box thinking, and artistic freedom.' },
  
  // Security
  { id: 'wv11', text: 'I prefer a stable job with a guaranteed pension over a risky startup.', trait: 'Security', explanation: 'Tip: You value peace of mind, job security, and long-term benefits.' },
  { id: 'wv12', text: 'Knowing exactly what my tasks are every day is reassuring to me.', trait: 'Security', explanation: 'Tip: Unpredictable environments make you anxious; you like steady routines.' },
];
