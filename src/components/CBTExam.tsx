import React, { useState, useEffect } from 'react';
import { Question, UserAnswer, TestResult } from '../types/Question';
import { sampleQuestions } from '../data/questions';
import QuestionDisplay from './QuestionDisplay';
import TestResults from './TestResults';
import './CBTExam.css';

const CBTExam: React.FC = () => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<UserAnswer[]>([]);
  const [isTestCompleted, setIsTestCompleted] = useState(false);
  const [testResult, setTestResult] = useState<TestResult | null>(null);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const questions: Question[] = sampleQuestions;
  const currentQuestion = questions[currentQuestionIndex];

  const handleAnswerSelect = (selectedOption: number) => {
    const existingAnswerIndex = userAnswers.findIndex((answer) => answer.questionId === currentQuestion.id);

    if (existingAnswerIndex !== -1) {
      // Update existing answer
      const updatedAnswers = [...userAnswers];
      updatedAnswers[existingAnswerIndex].selectedOption = selectedOption;
      setUserAnswers(updatedAnswers);
    } else {
      // Add new answer
      setUserAnswers([...userAnswers, { questionId: currentQuestion.id, selectedOption }]);
    }
  };

  const getCurrentAnswer = (): number | null => {
    const answer = userAnswers.find((answer) => answer.questionId === currentQuestion.id);
    return answer ? answer.selectedOption : null;
  };

  const navigateToQuestion = (direction: 'next' | 'previous') => {
    setIsTransitioning(true);

    setTimeout(() => {
      if (direction === 'next' && currentQuestionIndex < questions.length - 1) {
        setCurrentQuestionIndex(currentQuestionIndex + 1);
      } else if (direction === 'previous' && currentQuestionIndex > 0) {
        setCurrentQuestionIndex(currentQuestionIndex - 1);
      }
      setIsTransitioning(false);
    }, 300);
  };

  const calculateResults = (): TestResult => {
    let correctAnswers = 0;
    const details = questions.map((question) => {
      const userAnswer = userAnswers.find((answer) => answer.questionId === question.id);
      const isCorrect = userAnswer?.selectedOption === question.correctAnswer;

      if (isCorrect) correctAnswers++;

      return {
        questionId: question.id,
        question: question.question,
        userAnswer: userAnswer ? question.options[userAnswer.selectedOption] : 'Not answered',
        correctAnswer: question.options[question.correctAnswer],
        isCorrect,
      };
    });

    const percentge = Math.round((correctAnswers / questions.length) * 100);

    return {
      score: correctAnswers,
      totalQuestions: questions.length,
      percentge,
      correctAnswers,
      incorrectAnswers: questions.length - correctAnswers,
      details,
    };
  };

  const handleSubmitTest = () => {
    const unansweredQuestions = questions.length - userAnswers.length;

    let confirmMessage = 'Are you sure you want to submit your test?';
    if (unansweredQuestions > 0) {
      confirmMessage += `\n\nYou have ${unansweredQuestions} unanswered question(s). These will be marked as incorrect.`;
    }

    const confirmed = window.confirm(confirmMessage);

    if (confirmed) {
      const result = calculateResults();
      setTestResult(result);
      setIsTestCompleted(true);
    }
  };

  const restartTest = () => {
    setCurrentQuestionIndex(0);
    setUserAnswers([]);
    setIsTestCompleted(false);
    setTestResult(null);
    setIsTransitioning(false);
  };

  if (isTestCompleted && testResult) {
    return <TestResults result={testResult} onRestart={restartTest} />;
  }

  return (
    <div className="cbt-exam-container">
      <div className="exam-header">
        <h1>CBT Examination</h1>
        <div className="progress-info">
          <span>
            Question {currentQuestionIndex + 1} of {questions.length}
          </span>
        </div>
      </div>

      <div className="question-container">
        <QuestionDisplay
          question={currentQuestion}
          selectedAnswer={getCurrentAnswer()}
          onAnswerSelect={handleAnswerSelect}
          isTransitioning={isTransitioning}
        />
      </div>

      <div className="navigation-controls">
        <button
          className="nav-button prev-button"
          onClick={() => navigateToQuestion('previous')}
          disabled={currentQuestionIndex === 0 || isTransitioning}
        >
          Previous
        </button>

        <div className="question-indicators">
          {questions.map((_, index) => (
            <div
              key={index}
              className={`indicator ${index === currentQuestionIndex ? 'current' : ''} ${
                userAnswers.some((answer) => answer.questionId === questions[index].id) ? 'answered' : ''
              }`}
            />
          ))}
        </div>

        {currentQuestionIndex === questions.length - 1 ? (
          <button className="nav-button submit-button" onClick={handleSubmitTest} disabled={isTransitioning}>
            Submit Test
          </button>
        ) : (
          <button
            className="nav-button next-button"
            onClick={() => navigateToQuestion('next')}
            disabled={isTransitioning}
          >
            Next
          </button>
        )}
      </div>
    </div>
  );
};

export default CBTExam;
