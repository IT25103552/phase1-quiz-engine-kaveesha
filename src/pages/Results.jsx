import { Link, Navigate, useNavigate } from 'react-router-dom';
import { useQuiz } from '../context/useQuiz.js';
import { AnswerReview } from '../components/QuizUI.jsx';

export default function ResultsSummary() {
  const navigate = useNavigate();
  const { session, resetSession } = useQuiz();

  if (!session?.submitted || !session.result || !session.questions?.length) return <Navigate to="/" replace />;

  const { candidate, questions, answers, result } = session;
  const missed = result.total - result.correctCount;
  const timeOfDay = new Date(result.submittedAt).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });

  function handleRetake() {
    resetSession();
    navigate('/', { replace: true });
  }

  return (
    <section className="results-page">
      <div className="results-heading">
        <span className="eyebrow"><span className="eyebrow-rule" /> SESSION COMPLETE · {timeOfDay}</span>
        <h1>{result.passed ? 'That’s a good feeling.' : 'Good work showing up.'}</h1>
        <p>{candidate.name.split(' ')[0]}, your focus got you here. Take a look at how your answers came together.</p>
      </div>
      <div className="score-overview">
        <div className="score-ring" style={{ '--score-angle': `${result.percentage * 3.6}deg` }} aria-label={`${result.percentage} percent`}>
          <div className="score-ring-inner"><strong>{result.percentage}<span>%</span></strong><small>YOUR SCORE</small></div>
        </div>
        <div className="score-copy">
          <span className={`pass-badge ${result.passed ? 'pass-badge-good' : 'pass-badge-low'}`}><span aria-hidden="true">{result.passed ? '✓' : '↗'}</span> {result.passed ? 'PASSING SCORE' : 'ROOM TO GROW'}</span>
          <h2>{result.correctCount} <span>out of</span> {result.total} correct</h2>
          <p>{result.passed ? 'You reached the 50% pass mark. Nicely done.' : 'A fresh round is another chance to build on this.'} {missed > 0 && `${missed} ${missed === 1 ? 'answer' : 'answers'} to revisit below.`}</p>
          <div className="score-meta"><span>{candidate.categoryName}</span><i /> <span>{candidate.difficulty === 'any' ? 'Mixed bag' : `${candidate.difficulty[0].toUpperCase()}${candidate.difficulty.slice(1)}`}</span></div>
        </div>
      </div>
      <div className="answer-review-heading"><div><span className="step-label"><span>02</span> / ANSWER REVIEW</span><h2>Let’s learn from it.</h2></div><span className="review-count">{result.correctCount} RIGHT <i /> {missed} TO REVIEW</span></div>
      <div className="review-list">
        {questions.map((question, index) => (
          <div className="review-list-item" key={question.id}>
            <AnswerReview question={question} userAnswer={answers[index]} number={index + 1} compact />
            <Link className="review-link" to={`/review/${question.id}`} aria-label={`Read explanation for question ${index + 1}`}>View <span aria-hidden="true">↗</span></Link>
          </div>
        ))}
      </div>
      <div className="results-bottom"><span>Progress isn’t a straight line. You’re right where you need to be.</span><button type="button" className="primary-button" onClick={handleRetake}><span>Take another quiz</span><span className="button-arrow" aria-hidden="true">↗</span></button></div>
    </section>
  );
}