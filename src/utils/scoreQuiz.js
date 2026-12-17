export function calculateScore(questions, answers) {
  const total = questions.length;
  const correctCount = questions.reduce((score, question, index) => {
    return score + (answers[index] === question.correctAnswer ? 1 : 0);
  }, 0);
  const percentage = total === 0 ? 0 : Math.round((correctCount / total) * 100);

  return {
    total,
    correctCount,
    percentage,
    passed: percentage >= 50,
  };
}