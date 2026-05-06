const prisma = require('../config/prisma');

// Generate Paper (Auto)
exports.generateAuto = async (req, res, next) => {
  try {
    const { title, subject, className, board, totalMarks, sections } = req.body;

    // sections: [{ type: 'MCQ', count: 10, marks: 1 }, { type: 'SHORT', count: 5, marks: 2 }, ...]
    
    let allQuestions = [];

    for (const section of sections) {
      const questions = await prisma.$queryRawUnsafe(`
        SELECT * FROM Question 
        WHERE type = '${section.type}' 
        AND subject = '${subject}' 
        AND className = '${className}'
        ${board ? `AND board = '${board}'` : ''}
        ORDER BY RAND() 
        LIMIT ${section.count}
      `);
      
      allQuestions.push(...questions);
    }

    const paper = await prisma.paper.create({
      data: {
        title,
        subject,
        className,
        board,
        totalMarks,
        userId: req.user.id,
        questionsData: allQuestions
      }
    });

    res.status(201).json({ success: true, data: paper });
  } catch (error) {
    next(error);
  }
};

// Generate Paper (Manual)
exports.generateManual = async (req, res, next) => {
  try {
    const { title, subject, className, board, totalMarks, questionIds } = req.body;

    const questions = await prisma.question.findMany({
      where: { id: { in: questionIds } }
    });

    const paper = await prisma.paper.create({
      data: {
        title,
        subject,
        className,
        board,
        totalMarks,
        userId: req.user.id,
        questionsData: questions
      }
    });

    res.status(201).json({ success: true, data: paper });
  } catch (error) {
    next(error);
  }
};

// Get All Papers
exports.getPapers = async (req, res, next) => {
  try {
    const papers = await prisma.paper.findMany({
      where: { userId: req.user.id },
      orderBy: { createdAt: 'desc' }
    });
    res.status(200).json({ success: true, data: papers });
  } catch (error) {
    next(error);
  }
};

// Get Paper by ID
exports.getPaperById = async (req, res, next) => {
  try {
    const paper = await prisma.paper.findUnique({
      where: { id: parseInt(req.params.id) }
    });

    if (!paper) {
      return res.status(404).json({ success: false, message: 'Paper not found' });
    }

    res.status(200).json({ success: true, data: paper });
  } catch (error) {
    next(error);
  }
};
