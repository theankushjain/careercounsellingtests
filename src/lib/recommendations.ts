import { getTopTraits, calculateAptitudeScorePercentage, TestScores } from './scoring';

export interface RouteRecommendation {
  primary: string;
  paths: string[];
}

export const generateRecommendation = (grade: '10' | '12', scores: TestScores): RouteRecommendation => {
  const topRiasec = getTopTraits(scores['riasec'], 1)[0]?.trait || 'R';
  const topMI = getTopTraits(scores['multiple-intelligences'], 1)[0]?.trait || 'Logical';
  const aptPercentage = calculateAptitudeScorePercentage(scores.aptitude);

  if (grade === '10') {
    // Class 10 -> Stream recommendation
    if (topMI === 'Logical' && aptPercentage > 60) {
      return {
        primary: 'Science (PCM)',
        paths: ['Engineering', 'Architecture', 'Data Science'],
      };
    } else if (topRiasec === 'I' || topMI === 'Naturalist') {
      return {
        primary: 'Science (PCB)',
        paths: ['Medicine', 'Biotechnology', 'Pharmacy'],
      };
    } else if (topRiasec === 'E' || topRiasec === 'C') {
      return {
        primary: 'Commerce',
        paths: ['Chartered Accountancy', 'Business Management', 'Finance'],
      };
    } else {
      return {
        primary: 'Arts & Humanities',
        paths: ['Law', 'Psychology', 'Design', 'Journalism'],
      };
    }
  } else {
    // Class 12 -> Degree recommendation
    if (topRiasec === 'I' && topMI === 'Logical') {
      return {
        primary: 'B.Tech / B.E.',
        paths: ['Computer Science', 'Electronics', 'Mechanical Engineering'],
      };
    } else if (topRiasec === 'E') {
      return {
        primary: 'BBA / B.Com',
        paths: ['Marketing', 'Finance', 'Entrepreneurship'],
      };
    } else if (topRiasec === 'A') {
      return {
        primary: 'B.Des / B.Arch / Fine Arts',
        paths: ['Graphic Design', 'UI/UX', 'Architecture'],
      };
    } else if (topMI === 'Interpersonal' || topRiasec === 'S') {
      return {
        primary: 'B.A. Psychology / Sociology / Law',
        paths: ['Counseling', 'HR', 'Legal Practice'],
      };
    } else {
      return {
        primary: 'Bachelor of Science (B.Sc) / Specialized Diploma',
        paths: ['Research', 'Data Analysis', 'Teaching'],
      };
    }
  }
};
