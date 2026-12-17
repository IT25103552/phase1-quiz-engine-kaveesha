import { useCallback, useEffect } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { useQuiz } from '../context/useQuiz.js';
import useFetch from '../hooks/useFetch.js';
import useQuizTimer from '../hooks/useQuizTimer.js';
import { getFallbackQuestions } from '../data/fallbackQuestions.js';
import { normalizeQuestions } from '../utils/normalizeQuestions.js';
import { OptionButton, ProgressBar, TimerBadge } from '../components/QuizUI.jsx';

const QUIZ_SECONDS = 12 * 60;
const LETTERS = ['A', 'B', 'C', 'D'];

function LoadingCard() {
  return <div className="loading-card" role="status"><span className="loading-spinner" /><div><strong>Finding your questions…</strong><p>We’re putting your session together.</p></div></div>;
}

export default function QuizRunner() {
  const navigate = useNavigate();
  const { session, setQuestions, selectAnswer, setCurrentIndex, submitQuiz } = useQuiz();
  const requestUrl = session && !session.questions
    ? `https://opentdb.com/api.php?amount=10&category=${session.candidate.categoryId}${session.candidate.difficulty === 'any' ? '' : `&difficulty=${session.candidate.difficulty}`}&type=multiple`
    : null;
  const { data, loading, error } = useFetch(requestUrl);

  useEffect(() => {
    if (!session || session.questions) return;
    if (data) {
      setQuestions(normalizeQuestions(data), 'trivia', false);
    } else if (error) {
      const fallback = getFallbackQuestions(session.candidate.categoryId, session.candidate.difficulty);
      setQuestions(fallback.questions, 'offline', fallback.usedAllDifficulties);
    }
  }, [data, error, session, setQuestions]);

  const handleSubmit = useCallback(() => {
    submitQuiz();
    navigate('/results', { replace: true });
  }, [navigate, submitQuiz]);
  const { timeLabel, isUrgent } = useQuizTimer(QUIZ_SECONDS, Boolean(session?.questions?.length && !session.submitted), handleSubmit);

  if (!session) return <Navigate to="/" replace />;
  if (session.submitted) return <Navigate to="/results" replace />;
  if (!session.questions && (loading || !error)) return <LoadingCard />;
  if (!session.questions?.length) {
    return <div className="empty-state"><span className="empty-mark">↻</span><h1>We couldn’t find a question set.</h1><p>Try starting again in a moment. Your setup is still here.</p><button className="secondary-button" onClick={() => navigate('/')}>Back to setup</button></div>;
  }

  const { questions, answers, currentIndex, candidate, source, usedAllDifficulties } = session;
  const question = questions[currentIndex];
  const isLastQuestion = currentIndex === questions.length - 1;

  function handleSubmitClick() {
    const unanswered = answers.filter((answer) => answer === null).length;
    const confirmMessage = unanswered > 0
      ? `You have ${unanswered} unanswered ${unanswered === 1 ? 'question' : 'questions'}. Submit your quiz anyway?`
      : 'Ready to see how you did? Submit your quiz?';
    if (window.confirm(confirmMessage)) handleSubmit();
  }

  return (
    <section className="quiz-page">
      <div className="quiz-topline">
        <div className="quiz-topic"><span className="topic-dot" /> {candidate.categoryName}<span className="topic-divider">/</span> {candidate.difficulty === 'any' ? 'Mixed bag' : candidate.difficulty}</div>
        <TimerBadge label={timeLabel} urgent={isUrgent} />
      </div>
      {source === 'offline' && <div className="notice-banner" role="status"><span aria-hidden="true">⌁</span> We couldn’t reach the trivia service, so we’ve switched to our offline question set. You can keep going.{usedAllDifficulties ? ' It includes a mix of difficulty levels.' : ''}</div>}
      <ProgressBar current={currentIndex + 1} total={questions.length} />
      <article className="question-card" aria-labelledby="question-title">
        <div className="question-index"><span>QUESTION</span><strong>{String(currentIndex + 1).padStart(2, '0')}</strong><span className="question-of">/ {String(questions.length).padStart(2, '0')}</span></div>
        <h1 id="question-title">{question.question}</h1>
        <p className="question-instruction">Choose the answer that feels right.</p>
        <div className="option-list" role="group" aria-label="Answer choices">
          {question.options.map((option, optionIndex) => (
            <OptionButton
              key={option}
              option={option}
              letter={LETTERS[optionIndex]}
              selected={answers[currentIndex] === option}
              onClick={() => selectAnswer(currentIndex, option)}
            />
          ))}
        </div>
      </article>
      <div className="quiz-navigation">
        <button className="secondary-button previous-button" type="button" onClick={() => setCurrentIndex(currentIndex - 1)} disabled={currentIndex === 0}>
          <span aria-hidden="true">←</span> Previous
        </button>
        <div className="navigation-center"><span className="saved-dot" /> Your progress is saved in this session</div>
        {isLastQuestion ? (
          <button className="primary-button next-button" type="button" onClick={handleSubmitClick}><span>Finish quiz</span><span className="button-arrow" aria-hidden="true">↗</span></button>
        ) : (
          <button className="primary-button next-button" type="button" onClick={() => setCurrentIndex(currentIndex + 1)}><span>Next question</span><span className="button-arrow" aria-hidden="true">→</span></button>
        )}
      </div>
      <div className="question-dots" aria-label="Question navigation">
        {questions.map((item, index) => (
          <button key={item.id} type="button" className={`question-dot${currentIndex === index ? ' question-dot-active' : ''}${answers[index] ? ' question-dot-answered' : ''}`} aria-label={`Go to question ${index + 1}${answers[index] ? ', answered' : ', not answered'}`} aria-current={currentIndex === index ? 'step' : undefined} onClick={() => setCurrentIndex(index)} />
        ))}
      </div>
    </section>
  );
}