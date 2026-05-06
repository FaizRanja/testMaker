const express = require('express');
const prisma = require('../config/prisma');
const { verifyToken, requireInstitute } = require('../middleware/auth');

const router = express.Router();

/**
 * Random selection helper
 * @param {Array} array 
 * @param {number} count 
 * @returns {Array}
 */
function selectRandom(array, count) {
  const shuffled = [...array].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}

// @route   POST /api/papers/generate/auto
// @desc    Auto generate paper based on criteria and selection counts
router.post('/generate/auto', verifyToken, requireInstitute, async (req, res) => {
  try {
    const { 
      title,
      subject, 
      className, 
      board, 
      chapters, 
      mcqCount, 
      shortCount, 
      longCount, 
      difficulty, 
      language 
    } = req.body;


    // 1. Build Prisma where clause
    const whereClause = {
      subject,
      className,
      board: board ? board.toUpperCase().replace(/\s+/g, '') : undefined,


      verified: true
    };

    if (chapters && chapters !== 'all' && Array.isArray(chapters)) {
      whereClause.chapter = { in: chapters.map(c => parseInt(c)) };
    }

    if (difficulty && difficulty !== 'MIXED') {
      whereClause.difficulty = difficulty;
    }

    // 2. Fetch questions pool
    const [allMcqs, allShorts, allLongs] = await Promise.all([
      prisma.question.findMany({ 
        where: { ...whereClause, type: 'MCQ' },
        include: { options: true }
      }),
      prisma.question.findMany({ 
        where: { ...whereClause, type: 'SHORT' } 
      }),
      prisma.question.findMany({ 
        where: { ...whereClause, type: 'LONG' } 
      })
    ]);

    // 4. Validate if enough questions are available
    if (allMcqs.length < parseInt(mcqCount)) {
      return res.status(400).json({ 
        error: 'Not enough MCQ questions', 
        available: allMcqs.length, 
        requested: mcqCount 
      });
    }
    if (allShorts.length < parseInt(shortCount)) {
      return res.status(400).json({ 
        error: 'Not enough SHORT questions', 
        available: allShorts.length, 
        requested: shortCount 
      });
    }
    if (allLongs.length < parseInt(longCount)) {
      return res.status(400).json({ 
        error: 'Not enough LONG questions', 
        available: allLongs.length, 
        requested: longCount 
      });
    }

    // 3. Select randomly
    const selectedMcqs = selectRandom(allMcqs, parseInt(mcqCount));
    const selectedShorts = selectRandom(allShorts, parseInt(shortCount));
    const selectedLongs = selectRandom(allLongs, parseInt(longCount));

    const allSelectedIds = [
      ...selectedMcqs.map(q => q.id),
      ...selectedShorts.map(q => q.id),
      ...selectedLongs.map(q => q.id)
    ];

    // 5. Calculate total marks
    const totalMarks = (parseInt(mcqCount) * 1) + (parseInt(shortCount) * 2) + (parseInt(longCount) * 5);

    // 6. Save paper to Database
    const paper = await prisma.paper.create({
      data: {
        title: title || `${subject} - Class ${className} Auto Paper`,

        userId: req.user.id,
        subject,
        className,
        board: board ? board.toUpperCase() : null,
        language: language || 'both',
        totalMarks,
        duration: 150,
        paperType: 'AUTO',
        questionsData: allSelectedIds,
        isPublished: true
      }
    });

    // 7. Return Response
    res.json({
      paperId: paper.id,
      mcq: selectedMcqs,
      short: selectedShorts,
      long: selectedLongs,
      totalMarks,
      counts: { 
        mcq: parseInt(mcqCount), 
        short: parseInt(shortCount), 
        long: parseInt(longCount) 
      }
    });

  } catch (error) {
    console.error('[AUTO GENERATE] Error:', error);
    res.status(500).json({ message: 'Internal server error', error: error.message });
  }
});

// @route   POST /api/papers/generate/manual
// @desc    Manual generate paper from specific question IDs
router.post('/generate/manual', verifyToken, requireInstitute, async (req, res) => {
  try {
    const { title, questionIds, subject, className, board, userId } = req.body;

    if (!questionIds || !Array.isArray(questionIds)) {
      return res.status(400).json({ message: 'questionIds array is required' });
    }

    const questions = await prisma.question.findMany({
      where: { id: { in: questionIds.map(id => parseInt(id)) } },
      include: { options: true }
    });

    const mcqs = questions.filter(q => q.type === 'MCQ');
    const shorts = questions.filter(q => q.type === 'SHORT');
    const longs = questions.filter(q => q.type === 'LONG');

    const totalMarks = (mcqs.length * 1) + (shorts.length * 2) + (longs.length * 5);

    const paper = await prisma.paper.create({
      data: {
        title: title || 'Manual Paper',
        userId: userId ? parseInt(userId) : req.user.id,
        subject,
        className,
        board: board ? board.toUpperCase() : null,
        totalMarks,
        duration: 150,
        paperType: 'MANUAL',
        questionsData: questionIds,
        isPublished: true
      }
    });

    res.json({
      paperId: paper.id,
      mcq: mcqs,
      short: shorts,
      long: longs,
      totalMarks,
      counts: { mcq: mcqs.length, short: shorts.length, long: longs.length }
    });

  } catch (error) {
    console.error('[MANUAL GENERATE] Error:', error);
    res.status(500).json({ message: 'Internal server error', error: error.message });
  }
});

// @route   GET /api/papers/my-papers
// @desc    Get all papers for logged in user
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
// @desc    Get paper with all questions populated
router.get('/:id', verifyToken, async (req, res) => {
  try {
    const paperId = parseInt(req.params.id);
    const paper = await prisma.paper.findUnique({
      where: { id: paperId }
    });

    if (!paper) {
      return res.status(404).json({ message: 'Paper not found' });
    }

    // Parse question IDs from JSON
    const questionIds = Array.isArray(paper.questionsData) 
      ? paper.questionsData 
      : JSON.parse(paper.questionsData);
    
    // Fetch all questions
    const questions = await prisma.question.findMany({
      where: { id: { in: questionIds } },
      include: { options: true }
    });

    // Map questions back to their original order or categorize them
    const mcq = questions.filter(q => q.type === 'MCQ');
    const short = questions.filter(q => q.type === 'SHORT');
    const long = questions.filter(q => q.type === 'LONG');

    res.json({
      ...paper,
      mcq,
      short,
      long,
      questions // Include full list for flexibility
    });

  } catch (error) {
    console.error('[GET PAPER] Error:', error);
    res.status(500).json({ message: 'Internal server error', error: error.message });
  }
});

// @route   DELETE /api/papers/:id
// @desc    Delete paper
router.delete('/:id', verifyToken, async (req, res) => {
  try {
    const paper = await prisma.paper.findUnique({ where: { id: parseInt(req.params.id) } });
    
    if (!paper) return res.status(404).json({ message: 'Paper not found' });
    if (paper.userId !== req.user.id && req.user.role !== 'ADMIN') {
      return res.status(403).json({ message: 'Not authorized' });
    }

    await prisma.paper.delete({ where: { id: parseInt(req.params.id) } });
    res.json({ message: 'Paper deleted' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting paper', error: error.message });
  }
});

module.exports = router;
