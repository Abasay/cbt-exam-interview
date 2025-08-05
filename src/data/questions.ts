import { Question } from '../types/Question';

export const sampleQuestions: Question[] = [
  {
    id: 1,
    question: 'What is the capital of France?',
    options: ['London', 'Berlin', 'Paris', 'Madrid'],
    correctAnswer: 2,
    category: 'Geography',
  },
  {
    id: 2,
    question:
      'Which programming language is known for its use in web development and has a logo featuring a coffee cup?',
    options: ['Python', 'Java', 'JavaScript', 'C++'],
    correctAnswer: 1,
    category: 'Programming',
  },
  {
    id: 3,
    question: 'What is 15 + 27?',
    options: ['40', '42', '44', '45'],
    correctAnswer: 1,
    category: 'Mathematics',
  },
  {
    id: 4,
    question: "Who wrote the novel '1984'?",
    options: ['Aldous Huxley', 'George Orwell', 'Ray Bradbury', 'Ernest Hemingway'],
    correctAnswer: 1,
    category: 'Literature',
  },
];
