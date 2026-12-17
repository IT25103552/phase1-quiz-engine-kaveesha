import { useState } from 'react';
import { calculateScore } from '../utils/scoreQuiz.js';
import { QuizContext } from './QuizContext.js';

export function QuizProvider({ children }) {
  const [session, setSession] = useState(null);

  function beginSession(candidate) {
    setSession({
      candidate,
      questions: null,
      answers: [],
      currentIndex: 0,
      startedAt: Date.now(),
      submitted: false,
      result: null,
      source: null,
      usedAllDifficulties: false,
    });
  }

  function resetSession() {
    setSession(null);
  }

  function setQuestions(questions, source = 'trivia', usedAllDifficulties = false) {
    setSession((current) => {
      if (!current || current.submitted || current.questions) return current;

      return {
        ...current,
        questions: [...questions],
        answers: Array(questions.length).fill(null),
        source,
        usedAllDifficulties,
      };
    });
  }

  function selectAnswer(index, answer) {
    setSession((current) => {
      if (
        !current ||
        current.submitted ||
        !current.questions ||
        index < 0 ||
        index >= current.questions.length
      ) return current;

      const answers = [...current.answers];
      answers[index] = answer;

      return { ...current, answers };
    });
  }

  function setCurrentIndex(index) {
    setSession((current) => {
      if (!current || current.submitted || !current.questions) return current;

      return {
        ...current,
        currentIndex: Math.max(
          0,
          Math.min(index, current.questions.length - 1)
        ),
      };
    });
  }

  function submitQuiz() {
    if (!session || session.submitted || !session.questions?.length) {
      return false;
    }

    setSession((current) => {
      if (!current || current.submitted || !current.questions?.length) {
        return current;
      }

      return {
        ...current,
        submitted: true,
        result: {
          ...calculateScore(current.questions, current.answers),
          submittedAt: Date.now(),
        },
      };
    });

    return true;
  }

  const value = {
    session,
    beginSession,
    resetSession,
    setQuestions,
    selectAnswer,
    setCurrentIndex,
    submitQuiz,
  };

  return (
    <QuizContext.Provider value={value}>
      {children}
    </QuizContext.Provider>
  );
}