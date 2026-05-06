const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const prisma = require('../config/prisma');
const { verifyToken } = require('../middleware/auth');

const router = express.Router();

// Ensure uploads directory exists
const uploadDir = 'public/uploads';
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

// Multer Storage Configuration
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const uniqueName = `${Date.now()}_${file.originalname.replace(/\s+/g, '_')}`;
    cb(null, uniqueName);
  }
});

// File Filter (PDF only)
const fileFilter = (req, file, cb) => {
  if (file.mimetype === 'application/pdf') {
    cb(null, true);
  } else {
    cb(new Error('Only PDF files are allowed!'), false);
  }
};

const upload = multer({
  storage: storage,
  fileFilter: fileFilter,
  limits: { fileSize: 15 * 1024 * 1024 } // 15MB
});

// @route   POST /api/upload/pdf
// @desc    Upload PDF and save metadata to database
router.post('/pdf', verifyToken, upload.single('pdf'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: 'No file uploaded' });
    }

    const { subject, className, board, chapter, chapterName, isExercise } = req.body;

    // Save to UploadedFile table in MySQL
    const uploadedFile = await prisma.uploadedFile.create({
      data: {
        originalName: req.file.originalname,
        filename: req.file.filename,
        filePath: `public/uploads/${req.file.filename}`,
        fileUrl: `${req.protocol}://${req.get('host')}/uploads/${req.file.filename}`,
        size: req.file.size,
        subject: subject || 'General',
        className: className || 'Unknown',
        board: board || 'General',
        chapter: parseInt(chapter) || 0,
        chapterName: chapterName || '',
        isExercise: isExercise === 'true' || isExercise === true,
        uploadedBy: req.user.id,
        processed: false
      }
    });

    res.status(201).json({
      success: true,
      filename: uploadedFile.filename,
      originalName: uploadedFile.originalName,
      fileUrl: uploadedFile.fileUrl,
      filePath: uploadedFile.filePath,
      size: uploadedFile.size,
      uploadedFileId: uploadedFile.id
    });

  } catch (error) {
    console.error('[UPLOAD] Error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Upload failed', 
      error: error.message 
    });
  }
});

module.exports = router;
