const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function seedSampleQuestions() {
  const subject = 'Tarjuma Tul Quran';
  const className = '9';
  const board = 'LAHORE';


  console.log(`Seeding sample verified questions for ${subject}...`);

  // MCQ
  for (let i = 1; i <= 20; i++) {
    await prisma.question.create({
      data: {
        text: `Sample MCQ Question ${i} for Tarjuma Tul Quran?`,
        textUrdu: `ترجمۃ القرآن کا نمونہ کثیر الانتخابی سوال نمبر ${i}؟`,
        type: 'MCQ',
        subject,
        className,
        board,
        chapter: 1,
        difficulty: 'EASY',
        verified: true,
        options: {
          create: [
            { label: 'A', text: 'Option A', textUrdu: 'آپشن الف', isCorrect: true },
            { label: 'B', text: 'Option B', textUrdu: 'آپشن ب', isCorrect: false },
            { label: 'C', text: 'Option C', textUrdu: 'آپشن ج', isCorrect: false },
            { label: 'D', text: 'Option D', textUrdu: 'آپشن د', isCorrect: false },
          ]
        }
      }
    });
  }

  // SHORT
  for (let i = 1; i <= 15; i++) {
    await prisma.question.create({
      data: {
        text: `Sample Short Question ${i} for Tarjuma Tul Quran?`,
        textUrdu: `ترجمۃ القرآن کا نمونہ مختصر سوال نمبر ${i}؟`,
        type: 'SHORT',
        subject,
        className,
        board,
        chapter: 1,
        difficulty: 'MEDIUM',
        verified: true
      }
    });
  }

  // LONG
  for (let i = 1; i <= 10; i++) {
    await prisma.question.create({
      data: {
        text: `Sample Long Question ${i} for Tarjuma Tul Quran?`,
        textUrdu: `ترجمۃ القرآن کا نمونہ تفصیلی سوال نمبر ${i}؟`,
        type: 'LONG',
        subject,
        className,
        board,
        chapter: 1,
        difficulty: 'HARD',
        verified: true
      }
    });
  }

  console.log('Seeding complete!');
}

seedSampleQuestions().finally(() => prisma.$disconnect());
