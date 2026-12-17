export function ProgressBar({ current, total }) {
  const percentage = total ? (current / total) * 100 : 0;
  return (
    <div className="progress-wrap" aria-label={`Question ${current} of ${total}`}>
      <div className="progress-meta"><span>YOUR PROGRESS</span><span>{current} <em>/ {total}</em></span></div>
      <div className="progress-track" role="progressbar" aria-valuenow={current} aria-valuemin={0} aria-valuemax={total}>
        <span className="progress-fill" style={{ width: `${percentage}%` }} />
      </div>
    </div>
  );
}

export function TimerBadge({ label, urgent }) {
  return (
    <div className={`timer-badge${urgent ? ' timer-urgent' : ''}`} aria-live="polite" aria-label={`Time remaining ${label}`}>
      <span className="timer-icon" aria-hidden="true">◷</span>
      <span className="timer-copy"><small>TIME LEFT</small><strong>{label}</strong></span>
    </div>
  );
}

export function OptionButton({ option, letter, selected, onClick }) {
  return (
    <button
      type="button"
      className={`option-button${selected ? ' option-selected' : ''}`}
      aria-pressed={selected}
      onClick={onClick}
    >
      <span className="option-letter">{letter}</span>
      <span className="option-text">{option}</span>
      <span className="option-check" aria-hidden="true">{selected ? '✓' : ''}</span>
    </button>
  );
}

export function AnswerReview({ question, userAnswer, number, compact = false }) {
  const isCorrect = userAnswer === question.correctAnswer;
  return (
    <article className={`answer-review${isCorrect ? ' review-correct' : ' review-incorrect'}${compact ? ' review-compact' : ''}`}>
      <div className="review-topline">
        <span className="review-number">QUESTION {String(number).padStart(2, '0')}</span>
        <span className={`review-status ${isCorrect ? 'status-correct' : 'status-incorrect'}`}>
          <span aria-hidden="true">{isCorrect ? '✓' : '×'}</span> {isCorrect ? 'Correct' : userAnswer ? 'Not quite' : 'Skipped'}
        </span>
      </div>
      <h3>{question.question}</h3>
      <div className="review-answers">
        <div className={`review-answer${isCorrect ? ' answer-is-correct' : ' answer-is-wrong'}`}>
          <span className="review-answer-label">YOUR ANSWER</span>
          <span className="review-answer-value">{userAnswer || 'No answer selected'}</span>
        </div>
        {!isCorrect && (
          <div className="review-answer answer-is-correct">
            <span className="review-answer-label">CORRECT ANSWER</span>
            <span className="review-answer-value">{question.correctAnswer}</span>
          </div>
        )}
      </div>
      {!compact && <p className="review-explanation">{question.explanation}</p>}
    </article>
  );
}