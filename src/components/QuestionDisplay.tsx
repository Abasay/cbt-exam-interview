import React from 'react';
import { Question } from '../types/Question';
import './QuestionDisplay.css';

interface QuestionDisplayProps {
  question: Question;
  selectedAnswer: number | null;
  onAnswerSelect: (selectedOption: number) => void;
  isTransitioning: boolean;
}

const QuestionDisplay: React.FC<QuestionDisplayProps> = ({
  question,
  selectedAnswer,
  onAnswerSelect,
  isTransitioning
}) => {
  return (
    <div className={`question-display ${isTransitioning ? 'transitioning' : ''}`}>
      <div className="question-header">
        {question.category && (
          <span className="question-category">{question.category}</span>
        )}
        <h2 className="question-text">{question.question}</h2>
      </div>

      <div className="options-container">
        {question.options.map((option, index) => (
          <div
            key={index}
            className={`option ${selectedAnswer === index ? 'selected' : ''}`}
            onClick={() => onAnswerSelect(index)}
          >
            <div className="option-indicator">
              <span className="option-letter">
                {String.fromCharCode(65 + index)}
              </span>
            </div>
            <span className="option-text">{option}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default QuestionDisplay;
