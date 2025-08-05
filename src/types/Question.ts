export interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number; // Index of the correct option
  category?: string;
}

export interface UserAnswer {
  questionId: number;
  selectedOption: number;
}

export interface TestResult {
  score: number;
  totalQuestions: number;
  percentge: number;
  correctAnswers: number;
  incorrectAnswers: number;
  details: {
    questionId: number;
    question: string;
    userAnswer: string;
    correctAnswer: string;
    isCorrect: boolean;
  }[];
}
