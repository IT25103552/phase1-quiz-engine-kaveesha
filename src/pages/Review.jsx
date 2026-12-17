import { Link, Navigate, useParams } from 'react-router-dom';
import { useQuiz } from '../context/useQuiz.js';
import { AnswerReview } from '../components/QuizUI.jsx';

export default function QuestionReview() {
  const { questionId } = useParams();
  const { session } = useQuiz();
  if (!session?.submitted || !session.result || !session.questions?.length) return <Navigate to="/" replace />;

  const index = session.questions.findIndex((question) => question.id === questionId);
  if (index < 0) return <Navigate to="/results" replace />;
  const question = session.questions[index];

  return (
    <section className="deep-review-page">
      <Link className="back-link" to="/results"><span aria-hidden="true">←</span> Back to your results</Link>
      <div className="deep-review-heading"><span className="eyebrow"><span className="eyebrow-rule" /> A CLOSER LOOK · {String(index + 1).padStart(2, '0')}</span><h1>Every answer<br />teaches something.</h1><p>Here’s what you picked, and the thinking behind the correct answer.</p></div>
      <AnswerReview question={question} userAnswer={session.answers[index]} number={index + 1} />
      <div className="deep-review-actions">
        {index > 0 ? <Link className="secondary-button" to={`/review/${session.questions[index - 1].id}`}>← Previous answer</Link> : <span />}
        {index < session.questions.length - 1 ? <Link className="primary-button" to={`/review/${session.questions[index + 1].id}`}><span>Next answer</span><span className="button-arrow" aria-hidden="true">→</span></Link> : <Link className="primary-button" to="/results"><span>Back to summary</span><span className="button-arrow" aria-hidden="true">↗</span></Link>}
      </div>
    </section>
  );
}