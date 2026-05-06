const express = require('express');
const prisma = require('../config/prisma');
const { verifyToken, requireAdmin } = require('../middleware/auth');

const router = express.Router();

// @route   GET /api/admin/stats
// @desc    Get dashboard statistics
router.get('/stats', verifyToken, requireAdmin, async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const [totalUsers, activeSubs, totalQuestions, papersToday] = await Promise.all([
      prisma.user.count(),
      prisma.subscription.count({ where: { isActive: true } }),
      prisma.question.count(),
      prisma.paper.count({ where: { createdAt: { gte: today } } })
    ]);

    res.json({
      totalUsers,
      activeSubs,
      totalQuestions,
      papersToday
    });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching stats', error: error.message });
  }
});

// @route   GET /api/admin/users
// @desc    Get all users (Institutes)
router.get('/users', verifyToken, requireAdmin, async (req, res) => {
  try {
    const users = await prisma.user.findMany({
      where: { role: 'INSTITUTE' },
      include: { subscription: true },
      orderBy: { createdAt: 'desc' }
    });
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching users', error: error.message });
  }
});

// @route   PUT /api/admin/users/:id/toggle-status
// @desc    Activate/Deactivate user account
router.put('/users/:id/toggle-status', verifyToken, requireAdmin, async (req, res) => {
  try {
    const user = await prisma.user.findUnique({ where: { id: parseInt(req.params.id) } });
    if (!user) return res.status(404).json({ message: 'User not found' });

    const updatedUser = await prisma.user.update({
      where: { id: user.id },
      data: { isActive: !user.isActive }
    });

    res.json(updatedUser);
  } catch (error) {
    res.status(500).json({ message: 'Error toggling user status', error: error.message });
  }
});

// @route   GET /api/admin/sources
// @desc    Get all book sources
router.get('/sources', verifyToken, requireAdmin, async (req, res) => {
  try {
    const sources = await prisma.bookSource.findMany({
      include: { _count: { select: { questions: true } } },
      orderBy: { createdAt: 'desc' }
    });
    res.json(sources);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching sources', error: error.message });
  }
});

// @route   POST /api/admin/sources
// @desc    Create a new book source (PDF)
router.post('/sources', verifyToken, requireAdmin, async (req, res) => {
  try {
    const { title, subject, className, board, chapter, chapterName, filename, fileSize } = req.body;
    
    // Validate required fields
    if (!title || !subject || !className || !chapter || !filename) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    const source = await prisma.bookSource.create({
      data: {
        title,
        subject,
        className,
        board: board ? board.toUpperCase() : null,
        chapter: parseInt(chapter) || 0,
        chapterName: chapterName || '',
        filename,
        filePath: `/uploads/${filename}`,
        fileSize: parseInt(fileSize) || 0
      }
    });
    
    res.status(201).json(source);
  } catch (error) {
    console.error('[ADMIN] Source Creation Error:', error);
    res.status(500).json({ message: 'Error creating source', error: error.message });
  }
});

module.exports = router;
