/**
 * Manually builds the paper text for display/print without AI.
 */
const buildManualPaperText = (data) => {
  const {
    subject, className, board, totalMarks, timeAllowed,
    mcqQuestions, shortQuestions, longQuestions,
    shortAttempt, longAttempt, shortMarks, longMarks
  } = data;

  let text = `--------------------------------------------------\n`;
  text += `          EXAMINATION SYSTEM (PAKPATTAN)          \n`;
  text += `--------------------------------------------------\n`;
  text += `Subject: ${subject} | Class: ${className} | Board: ${board || 'LAHORE'}\n`;
  text += `Total Marks: ${totalMarks} | Time Allowed: ${timeAllowed} Mins\n`;
  text += `--------------------------------------------------\n\n`;

  // SECTION 1: OBJECTIVE (MCQs)
  if (mcqQuestions && mcqQuestions.length > 0) {
    text += `PART-I (OBJECTIVE TYPE) - [Marks: ${mcqQuestions.length}]\n`;
    text += `Q1. Choose the correct option from the following:\n\n`;
    mcqQuestions.forEach((q, i) => {
      text += `${i + 1}. ${q.textUrdu} (${q.textEnglish || q.text})\n`;
      if (q.options && q.options.length > 0) {
        const labels = ['A', 'B', 'C', 'D'];
        q.options.forEach((opt, idx) => {
          text += `   (${labels[idx]}) ${opt.textUrdu || opt.textEnglish || opt.text}  `;
        });
        text += `\n\n`;
      }
    });
    text += `\n`;
  }

  // SECTION 2: SHORT QUESTIONS
  if (shortQuestions && shortQuestions.length > 0) {
    text += `PART-II (SUBJECTIVE TYPE)\n`;
    text += `Q2. Answer any ${shortAttempt} of the following questions: [Marks: ${shortAttempt * shortMarks}]\n\n`;
    shortQuestions.forEach((q, i) => {
      text += `(${i + 1}) ${q.textUrdu} (${q.textEnglish || q.text})\n`;
    });
    text += `\n`;
  }

  // SECTION 3: LONG QUESTIONS
  if (longQuestions && longQuestions.length > 0) {
    text += `Q3. Attempt any ${longAttempt} of the following long questions: [Marks: ${longAttempt * longMarks}]\n\n`;
    longQuestions.forEach((q, i) => {
      text += `[${i + 1}] ${q.textUrdu} (${q.textEnglish || q.text})\n`;
    });
    text += `\n`;
  }

  text += `------------------- [ END OF PAPER ] -------------------\n`;
  return text;
};

module.exports = {
  buildManualPaperText
};
