const express = require('express');
const prisma = require('../config/prisma');
const { verifyToken } = require('../middleware/auth');
const checkSubscription = require('../middleware/checkSubscription');
const { GoogleGenerativeAI } = require('@google/generative-ai');
const { buildPaperPrompt } = require('../utils/geminiPaperPrompt');

const router = express.Router();
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

/**
 * Fisher-Yates Shuffle
 */
function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

// @route   GET /api/papers/chapters
// @desc    Get chapters with question counts (filtered by criteria)
router.get('/chapters', verifyToken, async (req, res) => {
  try {
    const { subject, className, board, difficulty } = req.query;

    const where = {
      subject,
      className,
      board: board ? board : undefined,
      verified: true
    };

    // Apply difficulty filter to counts if provided
    if (difficulty) {
      if (difficulty === 'EASY') {
        where.difficulty = { in: ['EASY'] };
      } else if (difficulty === 'MEDIUM') {
        where.difficulty = { in: ['EASY', 'MEDIUM'] };
      } else if (difficulty === 'HARD') {
        where.difficulty = { in: ['MEDIUM', 'HARD'] };
      }
    }

    const questions = await prisma.question.findMany({
      where,
      select: {
        chapter: true,
        chapterName: true,
        type: true
      }
    });

    // Group by chapter
    const chapterMap = {};
    questions.forEach(q => {
      if (!chapterMap[q.chapter]) {
        chapterMap[q.chapter] = {
          chapter: q.chapter,
          chapterName: q.chapterName || `Chapter ${q.chapter}`,
          questionCount: 0,
          mcqCount: 0,
          shortCount: 0,
          longCount: 0
        };
      }
      chapterMap[q.chapter].questionCount++;
      if (q.type === 'MCQ') chapterMap[q.chapter].mcqCount++;
      else if (q.type === 'SHORT') chapterMap[q.chapter].shortCount++;
      else if (q.type === 'LONG') chapterMap[q.chapter].longCount++;
    });

    res.json(Object.values(chapterMap).sort((a, b) => a.chapter - b.chapter));
  } catch (error) {
    res.status(500).json({ message: 'Error fetching chapters', error: error.message });
  }
});


// @route   GET /api/papers/pool
// @desc    Get questions for manual selection
router.get('/pool', verifyToken, async (req, res) => {
  try {
    const { subject, className, board, chapters } = req.query;
    const where = {
      subject,
      className,
      board: board || undefined,
      verified: true
    };
    if (chapters && chapters !== 'all') {
      const chapterArray = Array.isArray(chapters) ? chapters : chapters.split(',').map(c => parseInt(c));
      where.chapter = { in: chapterArray };
    }

    const questions = await prisma.question.findMany({
      where,
      include: { options: true },
      orderBy: { chapter: 'asc' }
    });

    res.json(questions);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching pool', error: error.message });
  }
});

// @route   POST /api/papers/generate
// @desc    Generate paper using AI
router.post('/generate', verifyToken, checkSubscription, async (req, res) => {
  try {
    const {
      subject, className, board,
      chapters,
      difficulty,
      languageMode,
      paperType,
      totalMarks,
      timeAllowed,
      mcqCount,
      shortTotal,
      shortAttempt,
      shortMarks,
      longTotal,
      longAttempt,
      longMarks,
      selectedQuestionIds
    } = req.body;

    let selectedMcqs = [];
    let selectedShorts = [];
    let selectedLongs = [];

    if (paperType === 'MANUAL' && selectedQuestionIds && selectedQuestionIds.length > 0) {
      const allQuestions = await prisma.question.findMany({
        where: { id: { in: selectedQuestionIds.map(id => parseInt(id)) } },
        include: { options: true }
      });
      selectedMcqs = allQuestions.filter(q => q.type === 'MCQ');
      selectedShorts = allQuestions.filter(q => q.type === 'SHORT');
      selectedLongs = allQuestions.filter(q => q.type === 'LONG');
    } else {
      const where = {
        subject,
        className,
        board: board || undefined,
        verified: true
      };

      if (chapters && chapters !== 'all' && Array.isArray(chapters)) {
        where.chapter = { in: chapters.map(c => parseInt(c)) };
      }

      if (difficulty) {
        if (difficulty === 'EASY') where.difficulty = { in: ['EASY'] };
        else if (difficulty === 'MEDIUM') where.difficulty = { in: ['EASY', 'MEDIUM'] };
        else if (difficulty === 'HARD') where.difficulty = { in: ['MEDIUM', 'HARD'] };
      }

      const [mcqPool, shortPool, longPool] = await Promise.all([
        prisma.question.findMany({ where: { ...where, type: 'MCQ' }, include: { options: true } }),
        prisma.question.findMany({ where: { ...where, type: 'SHORT' } }),
        prisma.question.findMany({ where: { ...where, type: 'LONG' } })
      ]);

      console.log(`[POOL DIAG] Subject: ${subject}, Class: ${className}, Difficulty: ${difficulty}`);
      console.log(`[POOL DIAG] MCQ: ${mcqPool.length}, SHORT: ${shortPool.length}, LONG: ${longPool.length}`);

      const finalMcqCount = parseInt(mcqCount);
      const finalShortTotal = parseInt(shortTotal);
      const finalLongTotal = parseInt(longTotal);

      if (mcqPool.length < finalMcqCount) throw new Error(`Not enough MCQs. Need ${finalMcqCount}, found ${mcqPool.length}.`);
      if (shortPool.length < finalShortTotal) throw new Error(`Not enough short questions. Need ${finalShortTotal}, found ${shortPool.length}.`);
      if (longPool.length < finalLongTotal) throw new Error(`Not enough long questions. Need ${finalLongTotal}, found ${longPool.length}.`);

      selectedMcqs = shuffle(mcqPool).slice(0, finalMcqCount);
      selectedShorts = shuffle(shortPool).slice(0, finalShortTotal);
      selectedLongs = shuffle(longPool).slice(0, finalLongTotal);
    }

    const prompt = buildPaperPrompt({
      className, subject, board, chapters, difficulty,
      languageMode, totalMarks, timeAllowed, 
      mcqCount: selectedMcqs.length, mcqMarks: selectedMcqs.length * 1,
      shortTotal: selectedShorts.length, shortAttempt, shortMarks,
      longTotal: selectedLongs.length, longAttempt, longMarks,
      mcqQuestions: selectedMcqs,
      shortQuestions: selectedShorts,
      longQuestions: selectedLongs
    });

    console.log(`[GENERATE] Calling Gemini AI (Key: ${process.env.GEMINI_API_KEY ? 'OK' : 'MISSING'})...`);
    
    const { buildManualPaperText } = require('../utils/localPaperFormatter');

    let paperText = "";
    if (paperType === 'MANUAL') {
      console.log(`[GENERATE] Skipping AI. Using local formatter for MANUAL paper.`);
      paperText = buildManualPaperText({
        subject, className, board, totalMarks, timeAllowed,
        mcqQuestions: selectedMcqs,
        shortQuestions: selectedShorts,
        longQuestions: selectedLongs,
        shortAttempt, shortMarks,
        longAttempt, longMarks
      });
    } else {
      console.log(`[GENERATE] Calling Gemini AI (Key: ${process.env.GEMINI_API_KEY ? 'OK' : 'MISSING'})...`);
      try {
        const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });
        const result = await model.generateContent(prompt);
        const response = await result.response;
        paperText = response.text();
      } catch (aiError) {
        console.error("[GENERATE] Gemini API Error:", aiError.message);
        
        // AUTO FALLBACK: If AI fails (Quota/Network), use the local formatter instead of crashing
        console.log(`[GENERATE] FALLBACK: Gemini failed. Using local professional formatter for AUTO paper.`);
        paperText = buildManualPaperText({
          subject, className, board, totalMarks, timeAllowed,
          mcqQuestions: selectedMcqs,
          shortQuestions: selectedShorts,
          longQuestions: selectedLongs,
          shortAttempt, shortMarks,
          longAttempt, longMarks
        });
        
        // Add a small note to the end of the text so user knows it was locally generated
        paperText += `\n\n(Note: This paper was generated using the system formatter because AI was temporarily busy.)`;
      }
    }



    const paper = await prisma.paper.create({
      data: {
        title: `${subject} - ${className} (${difficulty})`,
        subject,
        className,
        board: board || 'LAHORE',
        difficulty,
        totalMarks: parseInt(totalMarks),
        duration: parseInt(timeAllowed),
        paperType,
        languageMode,
        mcqCount: selectedMcqs.length,
        shortTotal: selectedShorts.length,
        shortAttempt: parseInt(shortAttempt),
        longTotal: selectedLongs.length,
        longAttempt: parseInt(longAttempt),
        generatedText: paperText,
        questionsData: [...selectedMcqs, ...selectedShorts, ...selectedLongs].map(q => ({ id: q.id, type: q.type, marks: q.type === 'MCQ' ? 1 : (q.type === 'SHORT' ? shortMarks : longMarks) })),
        userId: req.user.id
      }
    });

    res.status(201).json({ paper, paperText });

  } catch (error) {
    console.error('[GENERATE] Main Error:', error);
    res.status(500).json({ message: error.message || 'Error generating paper' });
  }
});

// @route   GET /api/papers/my-papers
router.get('/my-papers', verifyToken, async (req, res) => {
  try {
    const papers = await prisma.paper.findMany({
      where: { userId: req.user.id },
      orderBy: { createdAt: 'desc' }
    });
    res.json(papers);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching papers', error: error.message });
  }
});

// @route   GET /api/papers/:id
router.get('/:id', verifyToken, async (req, res) => {
  try {
    const paper = await prisma.paper.findUnique({
      where: { id: parseInt(req.params.id) }
    });
    
    if (!paper) return res.status(404).json({ message: 'Paper not found' });

    // Populate actual questions from questionsData
    const qIds = paper.questionsData.map(q => q.id);
    const questions = await prisma.question.findMany({
      where: { id: { in: qIds } },
      include: { options: true }
    });

    // Map them back to the paper object for the frontend
    const populatedPaper = {
      ...paper,
      questions: questions
    };

    res.json(populatedPaper);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching paper', error: error.message });
  }
});


// @route   DELETE /api/papers/:id
router.delete('/:id', verifyToken, async (req, res) => {
  try {
    await prisma.paper.delete({
      where: { id: parseInt(req.params.id), userId: req.user.id }
    });
    res.json({ message: 'Paper deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting paper', error: error.message });
  }
});

module.exports = router;
