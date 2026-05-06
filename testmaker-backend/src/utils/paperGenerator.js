/**
 * Randomly select a specific number of questions from an array
 */
const selectRandomQuestions = (questions, count) => {
  const shuffled = [...questions].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
};

/**
 * Calculate total marks for a set of questions
 */
const calculateMarks = (questions) => {
  return questions.reduce((total, q) => total + (q.marks || 0), 0);
};

/**
 * Format paper data with populated question details
 */
const formatPaperData = (paper, questions) => {
  return {
    ...paper,
    questions: questions.map(q => ({
      id: q.id,
      text: q.text,
      textUrdu: q.textUrdu,
      type: q.type,
      marks: q.marks,
      difficulty: q.difficulty,
      options: q.options,
      correctAnswer: q.correctAnswer
    }))
  };
};

module.exports = {
  selectRandomQuestions,
  calculateMarks,
  formatPaperData
};
