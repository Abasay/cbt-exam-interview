import React from 'react';
import { TestResult } from '../types/Question';
import './TestResults.css';

interface TestResultsProps {
  result: TestResult;
  onRestart: () => void;
}

const TestResults: React.FC<TestResultsProps> = ({ result, onRestart }) => {
  return (
    <div className="test-results-container">
      <div className="results-header">
        <h1>Test Results</h1>
        <div className="score-summary">
          <div className="score-details">
            <div className="score-item">
              <span className="label">Score:</span>
              <span className="value">
                {result.score} / {result.totalQuestions}
              </span>
            </div>
            <div className="score-item">
              <span className="label">Correct:</span>
              <span className="value correct">{result.correctAnswers}</span>
            </div>
            <div className="score-item">
              <span className="label">Incorrect:</span>
              <span className="value incorrect">{result.incorrectAnswers}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="detailed-results">
        <h2>Your Results</h2>
        <div className="questions-review">
          {result.details.map((detail, index) => (
            <div key={detail.questionId} className={`question-result ${detail.isCorrect ? 'correct' : 'incorrect'}`}>
              <div className="question-number">
                <span>Q{index + 1}</span>
              </div>

              <div className="question-content">
                <h3 className="question-text">{detail.question}</h3>

                <div className="answer-comparison">
                  <div className="answer-row">
                    <span className="answer-label">Your Answer:</span>
                    <span className={`answer-value ${detail.isCorrect ? 'correct' : 'incorrect'}`}>
                      {detail.userAnswer}
                    </span>
                  </div>

                  {!detail.isCorrect && (
                    <div className="answer-row">
                      <span className="answer-label">Correct Answer:</span>
                      <span className="answer-value correct">{detail.correctAnswer}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="results-actions">
        <button className="restart-button" onClick={onRestart}>
          Take Test Again
        </button>
      </div>
    </div>
  );
};

export default TestResults;
