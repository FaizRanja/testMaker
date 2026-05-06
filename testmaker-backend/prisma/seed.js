const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');
const prisma = new PrismaClient();

async function main() {
  console.log('Starting seeding...');
  const hashedPassword = await bcrypt.hash('password123', 10);

  // 1. Create Users
  console.log('Seeding users...');
  await prisma.user.upsert({
    where: { email: 'admin@testmaker.pk' },
    update: {},
    create: {
      name: 'Super Admin',
      email: 'admin@testmaker.pk',
      password: hashedPassword,
      role: 'ADMIN',
      isActive: true
    }
  });

  await prisma.user.upsert({
    where: { email: 'institute@testmaker.pk' },
    update: {},
    create: {
      name: 'Punjab Model School',
      email: 'institute@testmaker.pk',
      password: hashedPassword,
      role: 'INSTITUTE',
      isActive: true
    }
  });

  await prisma.user.upsert({
    where: { email: 'student@testmaker.pk' },
    update: {},
    create: {
      name: 'Ali Hassan',
      email: 'student@testmaker.pk',
      password: hashedPassword,
      role: 'STUDENT',
      isActive: true
    }
  });

  // 2. Tarjuma Tul Quran - Chapter 1
  console.log('Seeding Tarjuma Tul Quran Chapter 1...');
  const tq1Data = [
    {
      textEnglish: 'How many verses are in Surah Al-Fatiha?',
      textUrdu: 'سورۃ الفاتحہ میں کتنی آیات ہیں؟',
      type: 'MCQ', difficulty: 'EASY',
      options: [
        { label: 'A', textEnglish: '5 verses | 5 آیات', isCorrect: false },
        { label: 'B', textEnglish: '7 verses | 7 آیات', isCorrect: true },
        { label: 'C', textEnglish: '9 verses | 9 آیات', isCorrect: false },
        { label: 'D', textEnglish: '11 verses | 11 آیات', isCorrect: false }
      ]
    },

    {
      textEnglish: 'What is the meaning of Al-Fatiha?',
      textUrdu: 'الفاتحہ کا معنی کیا ہے؟',
      type: 'MCQ', difficulty: 'EASY',
      options: [
        { label: 'A', textEnglish: 'The Opening | افتتاح', isCorrect: true },
        { label: 'B', textEnglish: 'The Closing | اختتام', isCorrect: false },
        { label: 'C', textEnglish: 'The Middle | درمیان', isCorrect: false },
        { label: 'D', textEnglish: 'The End | آخر', isCorrect: false }
      ]
    },
    {
      textEnglish: 'Surah Al-Fatiha is also known as?',
      textUrdu: 'سورۃ الفاتحہ کو اور کس نام سے جانا جاتا ہے؟',
      type: 'MCQ', difficulty: 'MEDIUM',
      options: [
        { label: 'A', textEnglish: 'Umm ul Kitab | ام الکتاب', isCorrect: true },
        { label: 'B', textEnglish: 'Umm ul Quran | ام القرآن', isCorrect: false },
        { label: 'C', textEnglish: 'Both A and B | الف اور ب دونوں', isCorrect: false },
        { label: 'D', textEnglish: 'Al-Hamd | الحمد', isCorrect: false }
      ]
    },
    {
      textEnglish: 'In which para is Surah Al-Fatiha?',
      textUrdu: 'سورۃ الفاتحہ کونسے پارے میں ہے؟',
      type: 'MCQ', difficulty: 'EASY',
      options: [
        { label: 'A', textEnglish: 'Para 1 | پارہ 1', isCorrect: true },
        { label: 'B', textEnglish: 'Para 2 | پارہ 2', isCorrect: false },
        { label: 'C', textEnglish: 'Para 3 | پارہ 3', isCorrect: false },
        { label: 'D', textEnglish: 'Para 4 | پارہ 4', isCorrect: false }
      ]
    },
    {
      textEnglish: 'What is the translation of Bismillah ir Rahman ir Rahim?',
      textUrdu: 'بسم اللہ الرحمن الرحیم کا ترجمہ کیا ہے؟',
      type: 'MCQ', difficulty: 'EASY',
      options: [
        { label: 'A', textEnglish: 'In the name of Allah, the Most Gracious, the Most Merciful | اللہ کے نام سے جو بڑا مہربان نہایت رحم والا ہے', isCorrect: true },
        { label: 'B', textEnglish: 'Allah is One | اللہ ایک ہے', isCorrect: false },
        { label: 'C', textEnglish: 'Praise be to Allah | اللہ کی تعریف', isCorrect: false },
        { label: 'D', textEnglish: 'Allah is Great | اللہ بڑا ہے', isCorrect: false }
      ]
    },
    {
      textEnglish: 'What is the meaning of Alhamdulillah?',
      textUrdu: 'الحمدللہ کا معنی کیا ہے؟',
      type: 'MCQ', difficulty: 'EASY',
      options: [
        { label: 'A', textEnglish: 'Allah is One | اللہ ایک ہے', isCorrect: false },
        { label: 'B', textEnglish: 'All praise is for Allah | تمام تعریف اللہ کے لیے ہے', isCorrect: true },
        { label: 'C', textEnglish: 'Allah is Great | اللہ بڑا ہے', isCorrect: false },
        { label: 'D', textEnglish: 'We worship Allah | ہم اللہ کی عبادت کرتے ہیں', isCorrect: false }
      ]
    },
    {
      textEnglish: 'What does Rabbil Aalameen mean?',
      textUrdu: 'رب العالمین کا مطلب کیا ہے؟',
      type: 'MCQ', difficulty: 'MEDIUM',
      options: [
        { label: 'A', textEnglish: 'Lord of Muslims | مسلمانوں کا رب', isCorrect: false },
        { label: 'B', textEnglish: 'Lord of all worlds | تمام جہانوں کا رب', isCorrect: true },
        { label: 'C', textEnglish: 'Lord of heavens | آسمانوں کا رب', isCorrect: false },
        { label: 'D', textEnglish: 'Lord of earth | زمین کا رب', isCorrect: false }
      ]
    },
    {
      textEnglish: 'Iyyaka nabudu means?',
      textUrdu: 'ایاک نعبد کا مطلب کیا ہے؟',
      type: 'MCQ', difficulty: 'MEDIUM',
      options: [
        { label: 'A', textEnglish: 'We seek help from You | ہم تجھ سے مدد مانگتے ہیں', isCorrect: false },
        { label: 'B', textEnglish: 'You alone we worship | ہم صرف تیری عبادت کرتے ہیں', isCorrect: true },
        { label: 'C', textEnglish: 'Guide us | ہمیں ہدایت دے', isCorrect: false },
        { label: 'D', textEnglish: 'Praise be to You | تیری تعریف ہو', isCorrect: false }
      ]
    },
    {
      textEnglish: 'Sirat ul Mustaqeem means?',
      textUrdu: 'صراط المستقیم کا مطلب کیا ہے؟',
      type: 'MCQ', difficulty: 'MEDIUM',
      options: [
        { label: 'A', textEnglish: 'Wrong path | غلط راستہ', isCorrect: false },
        { label: 'B', textEnglish: 'Straight path | سیدھا راستہ', isCorrect: true },
        { label: 'C', textEnglish: 'Long path | لمبا راستہ', isCorrect: false },
        { label: 'D', textEnglish: 'Short path | چھوٹا راستہ', isCorrect: false }
      ]
    },
    {
      textEnglish: 'Surah Al-Fatiha is recited in every?',
      textUrdu: 'سورۃ الفاتحہ ہر ۔۔۔ میں پڑھی جاتی ہے؟',
      type: 'MCQ', difficulty: 'EASY',
      options: [
        { label: 'A', textEnglish: 'Rakat of prayer | نماز کی رکعت', isCorrect: true },
        { label: 'B', textEnglish: 'Friday prayer only | صرف جمعہ', isCorrect: false },
        { label: 'C', textEnglish: 'Eid prayer only | صرف عید', isCorrect: false },
        { label: 'D', textEnglish: 'Funeral prayer only | صرف جنازہ', isCorrect: false }
      ]
    },
    {
      textEnglish: 'Write the translation of Surah Al-Fatiha verse 1.',
      textUrdu: 'سورۃ الفاتحہ کی پہلی آیت کا ترجمہ لکھیں۔',
      type: 'SHORT', marks: 2, difficulty: 'EASY', options: []
    },
    {
      textEnglish: 'What are the main topics of Surah Al-Fatiha?',
      textUrdu: 'سورۃ الفاتحہ کے اہم موضوعات کیا ہیں؟',
      type: 'SHORT', marks: 2, difficulty: 'MEDIUM', options: []
    },
    {
      textEnglish: 'Why is Surah Al-Fatiha called Umm ul Kitab?',
      textUrdu: 'سورۃ الفاتحہ کو ام الکتاب کیوں کہتے ہیں؟',
      type: 'SHORT', marks: 2, difficulty: 'MEDIUM', options: []
    },
    {
      textEnglish: 'Write the meaning of Ar-Rahman and Ar-Raheem.',
      textUrdu: 'الرحمن اور الرحیم کا معنی لکھیں۔',
      type: 'SHORT', marks: 2, difficulty: 'EASY', options: []
    },
    {
      textEnglish: 'What dua is made in Surah Al-Fatiha?',
      textUrdu: 'سورۃ الفاتحہ میں کون سی دعا مانگی گئی ہے؟',
      type: 'SHORT', marks: 2, difficulty: 'MEDIUM', options: []
    },
    {
      textEnglish: 'Write a comprehensive note on the importance of Surah Al-Fatiha in Islam.',
      textUrdu: 'اسلام میں سورۃ الفاتحہ کی اہمیت پر ایک جامع نوٹ لکھیں۔',
      type: 'LONG', marks: 5, difficulty: 'HARD', options: []
    },
    {
      textEnglish: 'Explain the complete translation and tafseer of Surah Al-Fatiha.',
      textUrdu: 'سورۃ الفاتحہ کا مکمل ترجمہ اور تفسیر بیان کریں۔',
      type: 'LONG', marks: 5, difficulty: 'HARD', options: []
    },
    {
      textEnglish: 'What lessons do we learn from Surah Al-Fatiha? Explain in detail.',
      textUrdu: 'سورۃ الفاتحہ سے ہمیں کیا سبق ملتا ہے؟ تفصیل سے بیان کریں۔',
      type: 'LONG', marks: 5, difficulty: 'HARD', options: []
    }
  ];

  for (const q of tq1Data) {
    await prisma.question.create({
      data: {
        textEnglish: q.textEnglish,
        textUrdu: q.textUrdu,
        type: q.type,
        marks: q.marks || 1,
        difficulty: q.difficulty,
        subject: 'Tarjuma Tul Quran',
        className: '9',
        board: 'LAHORE',
        chapter: 1,
        chapterName: 'Surah Al-Fatiha | سورۃ الفاتحہ',
        verified: true,
        options: q.type === 'MCQ' ? { create: q.options.map(opt => ({ ...opt, textUrdu: opt.textEnglish.split('|')[1]?.trim() || opt.textEnglish })) } : undefined
      }
    });
  }

  // 3. Tarjuma Tul Quran - Chapter 2 (Surah Maryam)
  console.log('Seeding Tarjuma Tul Quran Chapter 2...');
  const tq2Data = [
    {
      textEnglish: 'How many verses are in Surah Maryam?',
      textUrdu: 'سورۃ مریم میں کتنی آیات ہیں؟',
      type: 'MCQ', difficulty: 'EASY',
      options: [
        { label: 'A', textEnglish: '90 | 90', isCorrect: false },
        { label: 'B', textEnglish: '98 | 98', isCorrect: true },
        { label: 'C', textEnglish: '100 | 100', isCorrect: false },
        { label: 'D', textEnglish: '110 | 110', isCorrect: false }
      ]
    },
    {
      textEnglish: 'Surah Maryam is in which Para?',
      textUrdu: 'سورۃ مریم کونسے پارے میں ہے؟',
      type: 'MCQ', difficulty: 'EASY',
      options: [
        { label: 'A', textEnglish: 'Para 14 | پارہ 14', isCorrect: false },
        { label: 'B', textEnglish: 'Para 15 | پارہ 15', isCorrect: false },
        { label: 'C', textEnglish: 'Para 16 | پارہ 16', isCorrect: true },
        { label: 'D', textEnglish: 'Para 17 | پارہ 17', isCorrect: false }
      ]
    },
    {
      textEnglish: 'Who recited Surah Maryam in the court of Najashi?',
      textUrdu: 'نجاشی کے دربار میں سورۃ مریم کس نے تلاوت کی؟',
      type: 'MCQ', difficulty: 'MEDIUM',
      options: [
        { label: 'A', textEnglish: 'Hazrat Usman R.A | حضرت عثمان رضی اللہ عنہ', isCorrect: false },
        { label: 'B', textEnglish: 'Hazrat Jafar R.A | حضرت جعفر رضی اللہ عنہ', isCorrect: true },
        { label: 'C', textEnglish: 'Hazrat Ali R.A | حضرت علی رضی اللہ عنہ', isCorrect: false },
        { label: 'D', textEnglish: 'Hazrat Abu Bakr R.A | حضرت ابوبکر رضی اللہ عنہ', isCorrect: false }
      ]
    },
    {
      textEnglish: 'Hazrat Maryam A.S was the mother of which Prophet?',
      textUrdu: 'حضرت مریم علیہ السلام کس نبی کی والدہ تھیں؟',
      type: 'MCQ', difficulty: 'EASY',
      options: [
        { label: 'A', textEnglish: 'Hazrat Musa A.S | حضرت موسیٰ علیہ السلام', isCorrect: false },
        { label: 'B', textEnglish: 'Hazrat Isa A.S | حضرت عیسیٰ علیہ السلام', isCorrect: true },
        { label: 'C', textEnglish: 'Hazrat Ibrahim A.S | حضرت ابراہیم علیہ السلام', isCorrect: false },
        { label: 'D', textEnglish: 'Hazrat Yahya A.S | حضرت یحییٰ علیہ السلام', isCorrect: false }
      ]
    },
    {
      textEnglish: 'What was the miracle of Hazrat Isa A.S birth?',
      textUrdu: 'حضرت عیسیٰ علیہ السلام کی پیدائش کا معجزہ کیا تھا؟',
      type: 'MCQ', difficulty: 'MEDIUM',
      options: [
        { label: 'A', textEnglish: 'Born without father | بغیر باپ کے پیدائش', isCorrect: true },
        { label: 'B', textEnglish: 'Born speaking | بولتے ہوئے پیدا ہوئے', isCorrect: false },
        { label: 'C', textEnglish: 'Born with light | روشنی کے ساتھ پیدا ہوئے', isCorrect: false },
        { label: 'D', textEnglish: 'Born in masjid | مسجد میں پیدا ہوئے', isCorrect: false }
      ]
    },
    {
      textEnglish: 'What was Najashi the king of?',
      textUrdu: 'نجاشی کس ملک کا بادشاہ تھا؟',
      type: 'MCQ', difficulty: 'MEDIUM',
      options: [
        { label: 'A', textEnglish: 'Yemen | یمن', isCorrect: false },
        { label: 'B', textEnglish: 'Syria | شام', isCorrect: false },
        { label: 'C', textEnglish: 'Habsha (Ethiopia) | حبشہ', isCorrect: true },
        { label: 'D', textEnglish: 'Iraq | عراق', isCorrect: false }
      ]
    },
    {
      textEnglish: 'What did Najashi say after hearing Surah Maryam?',
      textUrdu: 'سورۃ مریم سن کر نجاشی نے کیا کہا؟',
      type: 'MCQ', difficulty: 'HARD',
      options: [
        { label: 'A', textEnglish: 'This is magic | یہ جادو ہے', isCorrect: false },
        { label: 'B', textEnglish: 'Quran and Injeel are from same light | قرآن اور انجیل ایک ہی چراغ کی روشنیاں ہیں', isCorrect: true },
        { label: 'C', textEnglish: 'Muslims should leave | مسلمان چلے جائیں', isCorrect: false },
        { label: 'D', textEnglish: 'This is poetry | یہ شاعری ہے', isCorrect: false }
      ]
    },
    {
      textEnglish: 'How many Rukus are in Surah Maryam?',
      textUrdu: 'سورۃ مریم میں کتنے رکوع ہیں؟',
      type: 'MCQ', difficulty: 'MEDIUM',
      options: [
        { label: 'A', textEnglish: '4 | 4', isCorrect: false },
        { label: 'B', textEnglish: '6 | 6', isCorrect: true },
        { label: 'C', textEnglish: '8 | 8', isCorrect: false },
        { label: 'D', textEnglish: '10 | 10', isCorrect: false }
      ]
    },
    {
      textEnglish: 'The main theme of Surah Maryam is?',
      textUrdu: 'سورۃ مریم کا مرکزی موضوع کیا ہے؟',
      type: 'MCQ', difficulty: 'HARD',
      options: [
        { label: 'A', textEnglish: 'Jihad | جہاد', isCorrect: false },
        { label: 'B', textEnglish: 'Tauheed and stories of Prophets | توحید اور انبیاء کے قصص', isCorrect: true },
        { label: 'C', textEnglish: 'Trade rules | تجارت کے احکام', isCorrect: false },
        { label: 'D', textEnglish: 'Prayer rules | نماز کے احکام', isCorrect: false }
      ]
    },
    {
      textEnglish: 'Which Prophet is mentioned most in Surah Maryam?',
      textUrdu: 'سورۃ مریم میں کس نبی کا سب سے زیادہ ذکر ہے؟',
      type: 'MCQ', difficulty: 'MEDIUM',
      options: [
        { label: 'A', textEnglish: 'Hazrat Ibrahim A.S | حضرت ابراہیم علیہ السلام', isCorrect: false },
        { label: 'B', textEnglish: 'Hazrat Musa A.S | حضرت موسیٰ علیہ السلام', isCorrect: false },
        { label: 'C', textEnglish: 'Hazrat Isa A.S | حضرت عیسیٰ علیہ السلام', isCorrect: true },
        { label: 'D', textEnglish: 'Hazrat Yahya A.S | حضرت یحییٰ علیہ السلام', isCorrect: false }
      ]
    },
    {
      textEnglish: 'Write a brief introduction of Surah Maryam.',
      textUrdu: 'سورۃ مریم کا مختصر تعارف لکھیں۔',
      type: 'SHORT', marks: 2, difficulty: 'EASY', options: []
    },
    {
      textEnglish: 'What is the story of Hazrat Zakaria A.S in Surah Maryam?',
      textUrdu: 'سورۃ مریم میں حضرت زکریا علیہ السلام کا قصہ کیا ہے؟',
      type: 'SHORT', marks: 2, difficulty: 'MEDIUM', options: []
    },
    {
      textEnglish: 'Why did Muslims migrate to Habsha?',
      textUrdu: 'مسلمانوں نے حبشہ کی طرف ہجرت کیوں کی؟',
      type: 'SHORT', marks: 2, difficulty: 'MEDIUM', options: []
    },
    {
      textEnglish: 'What was the speech of Hazrat Isa A.S in the cradle?',
      textUrdu: 'حضرت عیسیٰ علیہ السلام نے گہوارے میں کیا کہا؟',
      type: 'SHORT', marks: 2, difficulty: 'HARD', options: []
    },
    {
      textEnglish: 'Write the lesson we learn from the story of Hazrat Maryam A.S.',
      textUrdu: 'حضرت مریم علیہ السلام کے قصے سے ہمیں کیا سبق ملتا ہے؟',
      type: 'SHORT', marks: 2, difficulty: 'MEDIUM', options: []
    },
    {
      textEnglish: 'Write a detailed note on the migration to Habsha and the role of Surah Maryam.',
      textUrdu: 'ہجرت حبشہ اور سورۃ مریم کے کردار پر تفصیلی نوٹ لکھیں۔',
      type: 'LONG', marks: 5, difficulty: 'HARD', options: []
    },
    {
      textEnglish: 'Explain the complete story of Hazrat Maryam A.S and the birth of Hazrat Isa A.S.',
      textUrdu: 'حضرت مریم علیہ السلام کا مکمل قصہ اور حضرت عیسیٰ علیہ السلام کی پیدائش بیان کریں۔',
      type: 'LONG', marks: 5, difficulty: 'HARD', options: []
    },
    {
      textEnglish: 'What are the main topics and lessons of Surah Maryam? Explain in detail.',
      textUrdu: 'سورۃ مریم کے مرکزی مضامین اور اسباق کیا ہیں؟ تفصیل سے بیان کریں۔',
      type: 'LONG', marks: 5, difficulty: 'HARD', options: []
    }
  ];

  for (const q of tq2Data) {
    await prisma.question.create({
      data: {
        textEnglish: q.textEnglish,
        textUrdu: q.textUrdu,
        type: q.type,
        marks: q.marks || 1,
        difficulty: q.difficulty,
        subject: 'Tarjuma Tul Quran',
        className: '9',
        board: 'LAHORE',
        chapter: 2,
        chapterName: 'Surah Maryam | سورۃ مریم',
        verified: true,
        options: q.type === 'MCQ' ? { create: q.options.map(opt => ({ ...opt, textUrdu: opt.textEnglish.split('|')[1]?.trim() || opt.textEnglish })) } : undefined
      }
    });
  }

  // 4. Physics Class 9 - Chapter 1
  console.log('Seeding Physics Class 9...');
  const physicsData = [
    {
      textEnglish: 'SI unit of length is?',
      textUrdu: 'لمبائی کی SI اکائی کیا ہے؟',
      type: 'MCQ', difficulty: 'EASY',
      options: [
        { label: 'A', textEnglish: 'Meter', textUrdu: 'میٹر', isCorrect: true },
        { label: 'B', textEnglish: 'Kilogram', textUrdu: 'کلوگرام', isCorrect: false },
        { label: 'C', textEnglish: 'Second', textUrdu: 'سیکنڈ', isCorrect: false },
        { label: 'D', textEnglish: 'Ampere', textUrdu: 'ایمپیر', isCorrect: false }
      ]
    },
    {
      textEnglish: 'Which instrument is used to measure diameter of wire?',
      textUrdu: 'تار کا قطر ناپنے کے لیے کونسا آلہ استعمال ہوتا ہے؟',
      type: 'MCQ', difficulty: 'EASY',
      options: [
        { label: 'A', textEnglish: 'Ruler', textUrdu: 'رولر', isCorrect: false },
        { label: 'B', textEnglish: 'Screw Gauge', textUrdu: 'سکرو گیج', isCorrect: true },
        { label: 'C', textEnglish: 'Vernier Caliper', textUrdu: 'ورنیئر کیلیپر', isCorrect: false },
        { label: 'D', textEnglish: 'Meter Rod', textUrdu: 'میٹر راڈ', isCorrect: false }
      ]
    },
    {
      textEnglish: 'Number of base units in SI system?',
      textUrdu: 'SI نظام میں بنیادی اکائیوں کی تعداد؟',
      type: 'MCQ', difficulty: 'EASY',
      options: [
        { label: 'A', textEnglish: '5', textUrdu: '5', isCorrect: false },
        { label: 'B', textEnglish: '6', textUrdu: '6', isCorrect: false },
        { label: 'C', textEnglish: '7', textUrdu: '7', isCorrect: true },
        { label: 'D', textEnglish: '8', textUrdu: '8', isCorrect: false }
      ]
    },
    {
      textEnglish: 'Least count of vernier caliper is?',
      textUrdu: 'ورنیئر کیلیپر کی کم سے کم پیمائش؟',
      type: 'MCQ', difficulty: 'MEDIUM',
      options: [
        { label: 'A', textEnglish: '0.01mm', textUrdu: '0.01 ملی میٹر', isCorrect: false },
        { label: 'B', textEnglish: '0.1mm', textUrdu: '0.1 ملی میٹر', isCorrect: true },
        { label: 'C', textEnglish: '1mm', textUrdu: '1 ملی میٹر', isCorrect: false },
        { label: 'D', textEnglish: '10mm', textUrdu: '10 ملی میٹر', isCorrect: false }
      ]
    },
    {
      textEnglish: 'Which is the unit of mass?',
      textUrdu: 'کمیت کی اکائی کونسی ہے؟',
      type: 'MCQ', difficulty: 'EASY',
      options: [
        { label: 'A', textEnglish: 'Newton', textUrdu: 'نیوٹن', isCorrect: false },
        { label: 'B', textEnglish: 'Joule', textUrdu: 'جول', isCorrect: false },
        { label: 'C', textEnglish: 'Kilogram', textUrdu: 'کلوگرام', isCorrect: true },
        { label: 'D', textEnglish: 'Watt', textUrdu: 'واٹ', isCorrect: false }
      ]
    },
    {
      textEnglish: 'Scientific notation of 0.00045 is?',
      textUrdu: '0.00045 کا سائنسی اظہار کیا ہے؟',
      type: 'MCQ', difficulty: 'MEDIUM',
      options: [
        { label: 'A', textEnglish: '4.5x10^-3', textUrdu: '4.5x10^-3', isCorrect: false },
        { label: 'B', textEnglish: '4.5x10^-4', textUrdu: '4.5x10^-4', isCorrect: true },
        { label: 'C', textEnglish: '4.5x10^-5', textUrdu: '4.5x10^-5', isCorrect: false },
        { label: 'D', textEnglish: '45x10^-5', textUrdu: '45x10^-5', isCorrect: false }
      ]
    },
    {
      textEnglish: 'Prefix for 10^-6 is?',
      textUrdu: '10^-6 کا سابقہ کیا ہے؟',
      type: 'MCQ', difficulty: 'EASY',
      options: [
        { label: 'A', textEnglish: 'milli', textUrdu: 'ملی', isCorrect: false },
        { label: 'B', textEnglish: 'micro', textUrdu: 'مائیکرو', isCorrect: true },
        { label: 'C', textEnglish: 'nano', textUrdu: 'نینوں', isCorrect: false },
        { label: 'D', textEnglish: 'pico', textUrdu: 'پیکو', isCorrect: false }
      ]
    },
    {
      textEnglish: 'Error in measurement is?',
      textUrdu: 'پیمائش میں غلطی کیا ہوتی ہے؟',
      type: 'MCQ', difficulty: 'MEDIUM',
      options: [
        { label: 'A', textEnglish: 'Difference from true value', textUrdu: 'اصل قیمت سے فرق', isCorrect: true },
        { label: 'B', textEnglish: 'Total measurement', textUrdu: 'کل پیمائش', isCorrect: false },
        { label: 'C', textEnglish: 'Average value', textUrdu: 'اوسط قیمت', isCorrect: false },
        { label: 'D', textEnglish: 'Final answer', textUrdu: 'آخری جواب', isCorrect: false }
      ]
    },
    {
      textEnglish: 'Define physical quantities and give examples.',
      textUrdu: 'طبیعی مقدار کی تعریف کریں اور مثالیں دیں۔',
      type: 'SHORT', marks: 2, difficulty: 'EASY'
    },
    {
      textEnglish: 'What is meant by least count?',
      textUrdu: 'کم سے کم شمار سے کیا مراد ہے؟',
      type: 'SHORT', marks: 2, difficulty: 'EASY'
    },
    {
      textEnglish: 'Differentiate between base and derived quantities.',
      textUrdu: 'بنیادی اور ماخوذ مقداروں میں فرق بتائیں۔',
      type: 'SHORT', marks: 2, difficulty: 'MEDIUM'
    },
    {
      textEnglish: 'Write SI units of force, pressure and energy.',
      textUrdu: 'قوت، دباؤ اور توانائی کی SI اکائیاں لکھیں۔',
      type: 'SHORT', marks: 2, difficulty: 'EASY'
    },
    {
      textEnglish: 'What is scientific notation? Give example.',
      textUrdu: 'سائنسی اظہار کیا ہے؟ مثال دیں۔',
      type: 'SHORT', marks: 2, difficulty: 'EASY'
    },
    {
      textEnglish: 'Explain different measuring instruments with their least counts.',
      textUrdu: 'مختلف پیمائشی آلات اور ان کی کم سے کم پیمائش بیان کریں۔',
      type: 'LONG', marks: 5, difficulty: 'MEDIUM'
    },
    {
      textEnglish: 'What are significant figures? Explain rules with examples.',
      textUrdu: 'معنی دار ہندسے کیا ہیں؟ قواعد مثالوں سے بیان کریں۔',
      type: 'LONG', marks: 5, difficulty: 'HARD'
    }
  ];

  for (const q of physicsData) {
    await prisma.question.create({
      data: {
        textEnglish: q.textEnglish,
        textUrdu: q.textUrdu,
        type: q.type,
        marks: q.marks || 1,
        difficulty: q.difficulty,
        subject: 'Physics',
        className: '9',
        board: 'LAHORE',
        chapter: 1,
        chapterName: 'Physical Quantities | طبیعی مقدار',
        verified: true,
        options: q.type === 'MCQ' ? { create: q.options } : undefined
      }
    });
  }

  const totalQuestions = tq1Data.length + tq2Data.length + physicsData.length;
  console.log('Seeding complete!');
  console.log('Users created: 3');
  console.log(`Tarjuma Tul Quran questions: ${tq1Data.length + tq2Data.length}`);
  console.log(`Physics questions: ${physicsData.length}`);
  console.log(`Total questions seeded: ${totalQuestions}`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
