const express = require('express');
const fs = require('fs');
const { GoogleGenerativeAI } = require('@google/generative-ai');
const prisma = require('../config/prisma');

const router = express.Router();
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// @route   POST /api/extract
// @desc    Extract questions from PDF using Gemini 1.5 Flash
router.post('/', async (req, res) => {
  try {
    const { 
      uploadedFileId, 
      filePath, 
      subject, 
      className, 
      board, 
      chapter, 
      chapterName, 
      isExercise 
    } = req.body;

    // STEP 1 — Read PDF with fs only
    if (!fs.existsSync(filePath)) {
      return res.status(404).json({ error: 'PDF file not found' });
    }
    const fileBuffer = fs.readFileSync(filePath);
    const base64 = fileBuffer.toString('base64');

    // STEP 2 — Send base64 to Gemini as inlineData
    const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });

    const prompt = `
You are an expert Pakistani exam question extractor.
This PDF contains text in Urdu, Arabic, or English.
You can read all three languages natively.

Extract ALL questions from this PDF and return ONLY a valid JSON array.
Rules:
- No markdown
- No backticks  
- No explanation
- Pure JSON array only

Each question object must have exactly these fields:
{
  "text": "Question in English (translate from Urdu/Arabic if needed)",
  "textUrdu": "سوال اردو میں (original if Urdu, translate if English)",
  "type": "MCQ or SHORT or LONG",
  "marks": 1,
  "difficulty": "EASY or MEDIUM or HARD",
  "isExercise": true,
  "options": [
    { "label": "A", "text": "English option", "textUrdu": "اردو آپشن", "isCorrect": false },
    { "label": "B", "text": "English option", "textUrdu": "اردو آپشن", "isCorrect": false },
    { "label": "C", "text": "English option", "textUrdu": "اردو آپشن", "isCorrect": false },
    { "label": "D", "text": "English option", "textUrdu": "اردو آپشن", "isCorrect": true }
  ]
}

Important rules:
- marks: 1 for MCQ, 2 for SHORT, 5 for LONG
- options array: only fill for MCQ, empty array [] for SHORT and LONG
- isExercise: true if question is from exercise section
- isExercise: false if question is conceptual or from notes
- For Urdu/Arabic PDF: put original text in textUrdu, translate to English in text
- For English PDF: put original in text, translate to Urdu in textUrdu
- Return ONLY the JSON array, nothing else
`;

    const result = await model.generateContent([
      {
        inlineData: {
          data: base64,
          mimeType: 'application/pdf'
        }
      },
      { text: prompt }
    ]);

    const responseText = result.response.text();

    // STEP 4 — Parse Gemini response safely
    let questions = [];
    try {
      const cleaned = responseText
        .replace(/```json/g, '')
        .replace(/```/g, '')
        .trim();
      questions = JSON.parse(cleaned);
    } catch (err) {
      return res.status(400).json({
        error: 'Invalid JSON from Gemini',
        raw: responseText
      });
    }

    // STEP 5 — Save to MySQL using Prisma
    let savedCount = 0;
    const savedQuestions = [];

    // Normalize board name for Enum compatibility
    const normalizedBoard = board ? board.toUpperCase().replace(/\s+/g, '') : null;

    for (const q of questions) {
      const createdQuestion = await prisma.question.create({
        data: {
          text: q.text,
          textUrdu: q.textUrdu,
          type: q.type,
          marks: parseInt(q.marks) || 1,
          difficulty: q.difficulty || 'MEDIUM',
          subject: subject,
          className: className,
          board: normalizedBoard,
          chapter: parseInt(chapter) || 0,
          chapterName: chapterName || '',
          isExercise: q.isExercise || false,
          verified: false,
          options: q.type === 'MCQ' && Array.isArray(q.options) ? {
            create: q.options.map(opt => ({
              label: opt.label,
              text: opt.text,
              textUrdu: opt.textUrdu,
              isCorrect: opt.isCorrect
            }))
          } : undefined
        }
      });
      savedQuestions.push(createdQuestion);
      savedCount++;
    }

    // After all saved, update UploadedFile set processed = true
    if (uploadedFileId) {
      await prisma.uploadedFile.update({
        where: { id: parseInt(uploadedFileId) },
        data: { processed: true }
      });
    }

    // STEP 6 — Return response
    return res.json({
      success: true,
      extracted: questions.length,
      saved: savedCount,
      uploadedFileId: uploadedFileId,
      questions: savedQuestions
    });

  } catch (err) {
    console.error('[EXTRACT] Error:', err);
    return res.status(500).json({ 
      error: 'Gemini API error', 
      details: err.message 
    });
  }
});

module.exports = router;
