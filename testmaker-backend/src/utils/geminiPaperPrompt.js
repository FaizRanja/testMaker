/**
 * Builds a structured prompt for Google Gemini to generate a professional Pakistani board-style exam paper.
 */
function buildPaperPrompt({
  className,
  subject,
  board,
  chapters,
  difficulty,
  languageMode,
  totalMarks,
  timeAllowed,
  mcqCount,
  mcqMarks,
  shortTotal,
  shortAttempt,
  shortMarks,
  longTotal,
  longAttempt,
  longMarks,
  mcqQuestions,
  shortQuestions,
  longQuestions
}) {
  return `You are a professional Pakistani board exam paper generator for ${board} Board.
  
PAPER SPECIFICATIONS:
- Class: ${className}
- Subject: ${subject}
- Chapters: ${Array.isArray(chapters) ? chapters.join(', ') : chapters}
- Difficulty Level: ${difficulty}
- Total Marks: ${totalMarks}
- Time Allowed: ${timeAllowed} minutes
- Language: ${languageMode} (Follow the Language Rules strictly below)

LANGUAGE RULES:
1. If URDU: The entire paper must be in Urdu (using Nastaliq-style script if possible in text). For Quranic subjects, show Arabic verses followed by Urdu translation.
2. If ENGLISH: The entire paper must be in English. For Quranic subjects, show Arabic verses followed by English translation.
3. If BOTH: Create a bilingual paper. Show Urdu first, followed by the English translation in parentheses (). Example: "سوال نمبر 1 (Question No 1)". For Quranic subjects, show Arabic verses followed by both Urdu and English translations.

PAPER STRUCTURE:
- Section A (Objective): ${mcqCount} MCQs. Each carries 1 mark. Total: ${mcqMarks}.
- Section B (Short Questions): ${shortTotal} questions provided. The student must attempt any ${shortAttempt}. Each carries ${shortMarks} marks.
  - NOTE: This section may include sub-sections like "Give Meanings of following Arabic Words" (WORD_MEANING) and "Translate following Verses" (ARABIC_TRANSLATION). Group them together if they exist.
- Section C (Long Questions): ${longTotal} questions provided. The student must attempt any ${longAttempt}. Each carries ${longMarks} marks.

INPUT DATA (Use these specific questions only):

MCQ QUESTIONS:
${JSON.stringify(mcqQuestions, null, 2)}

SHORT QUESTIONS:
${JSON.stringify(shortQuestions, null, 2)}

LONG QUESTIONS:
${JSON.stringify(longQuestions, null, 2)}

INSTRUCTIONS:
- Generate a complete, ready-to-print board-pattern exam paper.
- Include a professional header with School Name placeholder, Class, Subject, Time, and Marks.
- Organize clearly into Section A, Section B, and Section C.
- Use clear numbering (Q1, Q2, etc.).
- For MCQs, list options clearly (A, B, C, D).
- If questions have a 'section' like 'WORD_MEANING', present them as a dedicated sub-heading within Section B.
- If questions have 'textArabic', ALWAYS display the Arabic text clearly.
- Ensure the formatting is clean, professional, and follows the specified Language Rules.
- IMPORTANT: Return ONLY the formatted paper text. Do not include any conversational filler or markdown code blocks like \`\`\`markdown.`;
}

module.exports = { buildPaperPrompt };
