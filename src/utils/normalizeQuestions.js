function decodeHtml(value) {
  const textarea = document.createElement('textarea');
  textarea.innerHTML = value;
  return textarea.value;
}

function hashText(value) {
  let hash = 2166136261;
  for (let index = 0; index < value.length; index += 1) {
    hash ^= value.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return (hash >>> 0).toString(36);
}

export function normalizeQuestions(apiQuestions) {
  return apiQuestions.map((item) => {
    const question = decodeHtml(item.question);
    const correctAnswer = decodeHtml(item.correct_answer);
    const options = [...item.incorrect_answers.map(decodeHtml), correctAnswer]
      .sort(() => Math.random() - 0.5);

    return {
      id: `q-${hashText(`${item.category}-${question}`)}`,
      categoryName: decodeHtml(item.category),
      difficulty: item.difficulty,
      question,
      correctAnswer,
      options,
      explanation: `The correct answer is ${correctAnswer}.`,
    };
  });
}