const express = require('express');
const { GoogleGenerativeAI } = require('@google/generative-ai');
const fs = require('fs');
const path = require('path');
const prisma = require('../config/prisma');
const { verifyToken, requireAdmin, requireInstitute } = require('../middleware/auth');

const router = express.Router();
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// Helper to convert file to generative part
function fileToGenerativePart(filePath, mimeType) {
  return {
    inlineData: {
      data: Buffer.from(fs.readFileSync(filePath)).toString("base64"),
      mimeType
    },
  };
}

// @route   POST /api/questions/extract
// @desc    Extract questions using Gemini AI
router.post('/extract', verifyToken, requireInstitute, async (req, res) => {
  try {
    const { filename, subject, className, board, chapter, chapterName, isExercise, sourceId } = req.body;
    console.log(`[AI] Starting extraction for file: ${filename}, Subject: ${subject}`);

    if (!filename) return res.status(400).json({ message: 'Filename is required' });

    const filePath = path.join(__dirname, '../../public/uploads', filename);
    if (!fs.existsSync(filePath)) {
      return res.status(404).json({ message: 'File not found' });
    }

    // Initialize Gemini 1.5 Flash
    const model = genAI.getGenerativeModel({ model: "gemini-flash-latest" });



    const pdfPart = fileToGenerativePart(filePath, "application/pdf");
    const prompt = `You are a high-precision Pakistani Exam Paper Question Extractor.
Extract ALL potential exam questions from this PDF textbook chapter.
Focus on:
1. Exercise questions at the end of the chapter.
2. In-text questions found within boxes or highlighted areas.
3. Multiple Choice Questions (MCQs), Short Answer Questions, and Long Answer/Detailed Questions.

CRITICAL RULES:
- If the text is in Urdu (common for Islamiat, Urdu, Pak Studies), extract it into the 'textUrdu' field.
- If it's a bilingual book, provide both 'text' (English) and 'textUrdu'.
- For MCQs, extract all 4 options (A, B, C, D). If an Answer Key exists in the PDF, use it to set 'correctAnswer'.
- Determine the 'difficulty' based on the complexity of the question (EASY/MEDIUM/HARD).
- Assign 'marks': MCQ=1, Short=2, Long=5.

Return ONLY a JSON array in this format:
[
  {
    "text": "Question text in English",
    "textUrdu": "Question text in Urdu (if any, else null)",
    "type": "MCQ" | "SHORT" | "LONG",
    "marks": 1 | 2 | 5,
    "difficulty": "EASY" | "MEDIUM" | "HARD",
    "options": [{"label": "A", "text": "..."}, ...],
    "correctAnswer": "A" | "B" | "C" | "D",
    "isExercise": true | false
  }
]`;

    const result = await model.generateContent([prompt, pdfPart]);
    const response = await result.response;
    const text = response.text();

    // Parse JSON
    const cleanJson = text.replace(/```json/gi, '').replace(/```/gi, '').trim();
    let questionsArray;
    try {
      questionsArray = JSON.parse(cleanJson);
    } catch (err) {
      console.error("Gemini Response:", text);
      return res.status(500).json({ message: 'Failed to parse AI response', raw: text });
    }

    // Save to Database
    let savedCount = 0;
    const savedQuestions = [];

    for (const q of questionsArray) {
      const createdQuestion = await prisma.question.create({
        data: {
          text: q.text,
          textUrdu: q.textUrdu,
          type: q.type,
          subject: subject || 'General',
          className: className || 'Unknown',
          chapter: parseInt(chapter) || 0,
          chapterName: chapterName || '',
          board: board ? board.toUpperCase() : null,
          marks: q.marks || (q.type === 'MCQ' ? 1 : q.type === 'SHORT' ? 2 : 5),
          difficulty: q.difficulty || 'MEDIUM',
          isExercise: q.isExercise !== undefined ? q.isExercise : (isExercise || false),
          sourceFile: filename,
          sourceId: sourceId ? parseInt(sourceId) : null,
          options: q.type === 'MCQ' && q.options ? {
            create: q.options.map(opt => ({
              label: opt.label,
              text: opt.text,
              isCorrect: opt.label === q.correctAnswer
            }))
          } : undefined
        },
        include: { options: true }
      });
      savedQuestions.push(createdQuestion);
      savedCount++;
    }

    console.log(`[AI] Extraction complete. Saved ${savedCount} questions.`);

    res.json({
      extracted: questionsArray.length,
      saved: savedCount,
      questions: savedQuestions
    });

  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// @route   GET /api/questions/all
// @desc    Get all questions with filters
router.get('/all', verifyToken, async (req, res) => {
  try {
    const { subject, className, board, chapter, type, verified } = req.query;

    const filters = {};
    if (subject) filters.subject = subject;
    if (className) filters.className = className;
    if (board) filters.board = board.toUpperCase();
    if (chapter) filters.chapter = parseInt(chapter);
    if (type) filters.type = type;
    if (verified) filters.verified = verified === 'true';

    const questions = await prisma.question.findMany({
      where: filters,
      include: { options: true },
      orderBy: { createdAt: 'desc' }
    });

    res.json(questions);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// @route   PUT /api/questions/:id/verify
// @desc    Verify a question (Admin only)
router.put('/:id/verify', verifyToken, requireAdmin, async (req, res) => {
  try {
    const question = await prisma.question.update({
      where: { id: parseInt(req.params.id) },
      data: { verified: true }
    });
    console.log(`[ADMIN] Question ${req.params.id} verified.`);
    res.json(question);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// @route   DELETE /api/questions/:id
// @desc    Delete a question (Admin only)
router.delete('/:id', verifyToken, requireAdmin, async (req, res) => {
  try {
    await prisma.question.delete({
      where: { id: parseInt(req.params.id) }
    });
    res.json({ message: 'Question deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;
