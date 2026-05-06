const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const advancedQuestions = [
  {
    "questionNo": 1,
    "textUrdu": "حضرت موسیٰ علیہ السلام کا تفصیلی ذکر ہے:",
    "textEnglish": "Detailed mention of Hazrat Musa (A.S) is in:",
    "textArabic": null,
    "arabicUrduTranslation": null,
    "arabicEnglishTranslation": null,
    "type": "MCQ",
    "section": "OBJECTIVE",
    "marks": 1,
    "difficulty": "EASY",
    "isExercise": true,
    "options": [
      {"label": "A", "textUrdu": "سورہ مریم میں", "textEnglish": "In Surah Maryam", "isCorrect": false},
      {"label": "B", "textUrdu": "سورۃ طہ میں", "textEnglish": "In Surah Taha", "isCorrect": true},
      {"label": "C", "textUrdu": "سورۃ الحج میں", "textEnglish": "In Surah Al-Hajj", "isCorrect": false},
      {"label": "D", "textUrdu": "سورۃ الانبیاء میں", "textEnglish": "In Surah Al-Anbiya", "isCorrect": false}
    ]
  },
  {
    "questionNo": 2,
    "textUrdu": "سورہ طہ کو سن کر مسلمان ہوئے:",
    "textEnglish": "Who accepted Islam after listening to Surah Taha?",
    "textArabic": null,
    "arabicUrduTranslation": null,
    "arabicEnglishTranslation": null,
    "type": "MCQ",
    "section": "OBJECTIVE",
    "marks": 1,
    "difficulty": "EASY",
    "isExercise": true,
    "options": [
      {"label": "A", "textUrdu": "حضرت عمرؓ", "textEnglish": "Hazrat Umar (R.A)", "isCorrect": true},
      {"label": "B", "textUrdu": "حضرت عثمانؓ", "textEnglish": "Hazrat Usman (R.A)", "isCorrect": false},
      {"label": "C", "textUrdu": "حضرت علیؓ", "textEnglish": "Hazrat Ali (R.A)", "isCorrect": false},
      {"label": "D", "textUrdu": "حضرت زبیرؓ", "textEnglish": "Hazrat Zubair (R.A)", "isCorrect": false}
    ]
  },
  {
    "questionNo": 3,
    "textUrdu": "حق کا انکار کرنے والوں کے بارے میں مظاہرہ کرنا چاہیے:",
    "textEnglish": "Regarding those who deny the truth, one should demonstrate:",
    "textArabic": null,
    "arabicUrduTranslation": null,
    "arabicEnglishTranslation": null,
    "type": "MCQ",
    "section": "OBJECTIVE",
    "marks": 1,
    "difficulty": "EASY",
    "isExercise": true,
    "options": [
      {"label": "A", "textUrdu": "جلد بازی کا", "textEnglish": "Haste", "isCorrect": false},
      {"label": "B", "textUrdu": "زبر دست غصے کا", "textEnglish": "Severe anger", "isCorrect": false},
      {"label": "C", "textUrdu": "شعلہ بیانی کا", "textEnglish": "Fiery speech", "isCorrect": false},
      {"label": "D", "textUrdu": "صبر و تحمل کا", "textEnglish": "Patience and forbearance", "isCorrect": true}
    ]
  },
  {
    "questionNo": 4,
    "textUrdu": "حضرت محمد رسول اللہ ﷺ کا سب سے بڑا معجزہ ہے:",
    "textEnglish": "The greatest miracle of Hazrat Muhammad ﷺ is:",
    "textArabic": null,
    "arabicUrduTranslation": null,
    "arabicEnglishTranslation": null,
    "type": "MCQ",
    "section": "OBJECTIVE",
    "marks": 1,
    "difficulty": "EASY",
    "isExercise": true,
    "options": [
      {"label": "A", "textUrdu": "پانی میں برکت", "textEnglish": "Blessing in water", "isCorrect": false},
      {"label": "B", "textUrdu": "چاند کے دو ٹکڑے ہونا", "textEnglish": "Splitting of the moon", "isCorrect": false},
      {"label": "C", "textUrdu": "واقعہ معراج", "textEnglish": "The event of Miraj", "isCorrect": false},
      {"label": "D", "textUrdu": "قرآن مجید", "textEnglish": "The Holy Quran", "isCorrect": true}
    ]
  },
  {
    "questionNo": 5,
    "textUrdu": "اصل کامیابی کا فیصلہ ہوگا:",
    "textEnglish": "The decision of real success will be on:",
    "textArabic": null,
    "arabicUrduTranslation": null,
    "arabicEnglishTranslation": null,
    "type": "MCQ",
    "section": "OBJECTIVE",
    "marks": 1,
    "difficulty": "EASY",
    "isExercise": true,
    "options": [
      {"label": "A", "textUrdu": "نتیجے کے دن", "textEnglish": "The day of result", "isCorrect": false},
      {"label": "B", "textUrdu": "عید کے دن", "textEnglish": "The day of Eid", "isCorrect": false},
      {"label": "C", "textUrdu": "قیامت کے دن", "textEnglish": "The Day of Resurrection", "isCorrect": true},
      {"label": "D", "textUrdu": "حج کے دن", "textEnglish": "The day of Hajj", "isCorrect": false}
    ]
  },
  {
    "questionNo": 1,
    "textUrdu": "سورۃ طہ کا یہ نام کیوں رکھا گیا؟",
    "textEnglish": "Why was Surah Taha named so?",
    "textArabic": null,
    "arabicUrduTranslation": null,
    "arabicEnglishTranslation": null,
    "type": "SHORT",
    "section": "SHORT_ANSWER",
    "marks": 2,
    "difficulty": "EASY",
    "isExercise": true,
    "options": []
  },
  {
    "questionNo": 2,
    "textUrdu": "سورۃ طہ کا خلاصہ کیا ہے؟",
    "textEnglish": "What is the summary of Surah Taha?",
    "textArabic": null,
    "arabicUrduTranslation": null,
    "arabicEnglishTranslation": null,
    "type": "SHORT",
    "section": "SHORT_ANSWER",
    "marks": 2,
    "difficulty": "EASY",
    "isExercise": true,
    "options": []
  },
  {
    "questionNo": 3,
    "textUrdu": "سورۃ طہ کے علمی و عملی نکات میں سے دو تحریر کیجیے۔",
    "textEnglish": "Write down two educational and practical points of Surah Taha.",
    "textArabic": null,
    "arabicUrduTranslation": null,
    "arabicEnglishTranslation": null,
    "type": "SHORT",
    "section": "SHORT_ANSWER",
    "marks": 2,
    "difficulty": "MEDIUM",
    "isExercise": true,
    "options": []
  },
  {
    "questionNo": 1,
    "textUrdu": "لفظ بَصِيرٌ کا معنی لکھیں",
    "textEnglish": "Write the meaning of the word: Baseer",
    "textArabic": "بَصِيرٌ",
    "arabicUrduTranslation": null,
    "arabicEnglishTranslation": null,
    "type": "WORD_MEANING",
    "section": "WORD_MEANING",
    "marks": 1,
    "difficulty": "EASY",
    "isExercise": false,
    "options": []
  },
  {
    "questionNo": 2,
    "textUrdu": "لفظ لِسَانِي کا معنی لکھیں",
    "textEnglish": "Write the meaning of the word: Lisani",
    "textArabic": "لِسَانِي",
    "arabicUrduTranslation": null,
    "arabicEnglishTranslation": null,
    "type": "WORD_MEANING",
    "section": "WORD_MEANING",
    "marks": 1,
    "difficulty": "EASY",
    "isExercise": false,
    "options": []
  },
  {
    "questionNo": 3,
    "textUrdu": "لفظ أَزْرِي کا معنی لکھیں",
    "textEnglish": "Write the meaning of the word: Azri",
    "textArabic": "أَزْرِي",
    "arabicUrduTranslation": null,
    "arabicEnglishTranslation": null,
    "type": "WORD_MEANING",
    "section": "WORD_MEANING",
    "marks": 1,
    "difficulty": "EASY",
    "isExercise": false,
    "options": []
  },
  {
    "questionNo": 4,
    "textUrdu": "لفظ قَدْ کا معنی لکھیں",
    "textEnglish": "Write the meaning of the word: Qad",
    "textArabic": "قَدْ",
    "arabicUrduTranslation": null,
    "arabicEnglishTranslation": null,
    "type": "WORD_MEANING",
    "section": "WORD_MEANING",
    "marks": 1,
    "difficulty": "EASY",
    "isExercise": false,
    "options": []
  },
  {
    "questionNo": 5,
    "textUrdu": "لفظ اشْرَحْ کا معنی لکھیں",
    "textEnglish": "Write the meaning of the word: Ishrah",
    "textArabic": "اشْرَحْ",
    "arabicUrduTranslation": null,
    "arabicEnglishTranslation": null,
    "type": "WORD_MEANING",
    "section": "WORD_MEANING",
    "marks": 1,
    "difficulty": "EASY",
    "isExercise": false,
    "options": []
  },
  {
    "questionNo": 1,
    "textUrdu": "قَالَ رَبِّ اشْرَحْ لِي صَدْرِي کا ترجمہ لکھیں",
    "textEnglish": "Write the translation of: Qala Rabbi Ishrah Li Sadri",
    "textArabic": "قَالَ رَبِّ اشْرَحْ لِي صَدْرِي",
    "arabicUrduTranslation": null,
    "arabicEnglishTranslation": null,
    "type": "SHORT",
    "section": "ARABIC_TRANSLATION",
    "marks": 2,
    "difficulty": "MEDIUM",
    "isExercise": true,
    "options": []
  },
  {
    "questionNo": 2,
    "textUrdu": "وَيَسِّرْ لِي أَمْرِي کا ترجمہ لکھیں",
    "textEnglish": "Write the translation of: Wa Yassir Li Amri",
    "textArabic": "وَيَسِّرْ لِي أَمْرِي",
    "arabicUrduTranslation": null,
    "arabicEnglishTranslation": null,
    "type": "SHORT",
    "section": "ARABIC_TRANSLATION",
    "marks": 2,
    "difficulty": "MEDIUM",
    "isExercise": true,
    "options": []
  },
  {
    "questionNo": 3,
    "textUrdu": "وَاحْلُلْ عُقْدَةً مِنْ لِسَانِي کا ترجمہ لکھیں",
    "textEnglish": "Write the translation of: Wahlul Uqdatan Min Lisani",
    "textArabic": "وَاحْلُلْ عُقْدَةً مِنْ لِسَانِي",
    "arabicUrduTranslation": null,
    "arabicEnglishTranslation": null,
    "type": "SHORT",
    "section": "ARABIC_TRANSLATION",
    "marks": 2,
    "difficulty": "MEDIUM",
    "isExercise": true,
    "options": []
  },
  {
    "questionNo": 1,
    "textUrdu": "سورۃ طہ کا تعارف اور مضامین تحریر کیجیے۔",
    "textEnglish": "Write the introduction and themes of Surah Taha.",
    "textArabic": null,
    "arabicUrduTranslation": null,
    "arabicEnglishTranslation": null,
    "type": "LONG",
    "section": "LONG_ANSWER",
    "marks": 10,
    "difficulty": "HARD",
    "isExercise": true,
    "options": []
  },
  {
    "questionNo": 1,
    "textUrdu": "حضرت موسیٰ علیہ السلام کی زندگی کے مختلف ادوار پر ایک مضمون تحریر کیجیے۔",
    "textEnglish": "Write an essay on the different periods of Hazrat Musa's (A.S) life.",
    "textArabic": null,
    "arabicUrduTranslation": null,
    "arabicEnglishTranslation": null,
    "type": "LONG",
    "section": "STUDENT_ACTIVITY",
    "marks": 5,
    "difficulty": "MEDIUM",
    "isExercise": false,
    "options": []
  },
  {
    "questionNo": 2,
    "textUrdu": "قرآن مجید کی جن سورتوں کے نام حروف مقطعات پر رکھے گئے ہیں ان کی ایک فہرست بنائیے۔",
    "textEnglish": "Make a list of those Surahs of the Holy Quran which are named after Muqattaat letters.",
    "textArabic": null,
    "arabicUrduTranslation": null,
    "arabicEnglishTranslation": null,
    "type": "SHORT",
    "section": "STUDENT_ACTIVITY",
    "marks": 3,
    "difficulty": "MEDIUM",
    "isExercise": false,
    "options": []
  },
  {
    "questionNo": 1,
    "textUrdu": "سورۃ طہ میں موجود علم میں اضافے کی دعا طلبہ کو یاد کرائی جائیں۔",
    "textEnglish": "Students should be made to memorize the prayer for increase in knowledge present in Surah Taha.",
    "textArabic": null,
    "arabicUrduTranslation": null,
    "arabicEnglishTranslation": null,
    "type": "LONG",
    "section": "TEACHER_ACTIVITY",
    "marks": 0,
    "difficulty": "EASY",
    "isExercise": false,
    "options": []
  },
  {
    "questionNo": 1,
    "textUrdu": "درج ذیل دعا کا ترجمہ لکھیں: رَبِّ اشْرَحْ لِي",
    "textEnglish": "Write the translation of this dua: Rabbi Ishrah Li",
    "textArabic": "رَبِّ اشْرَحْ لِي صَدْرِي وَيَسِّرْ لِي أَمْرِي",
    "arabicUrduTranslation": null,
    "arabicEnglishTranslation": null,
    "type": "QURANIC_DUA",
    "section": "QURANIC_DUA",
    "marks": 2,
    "difficulty": "MEDIUM",
    "isExercise": false,
    "options": []
  },
  {
    "questionNo": 2,
    "textUrdu": "درج ذیل دعا کا ترجمہ لکھیں: وَاحْلُلْ عُقْدَةً",
    "textEnglish": "Write the translation of this dua: Wahlul Uqdatan",
    "textArabic": "وَاحْلُلْ عُقْدَةً مِّن لِّسَانِي يَفْقَهُوا قَوْلِي",
    "arabicUrduTranslation": null,
    "arabicEnglishTranslation": null,
    "type": "QURANIC_DUA",
    "section": "QURANIC_DUA",
    "marks": 2,
    "difficulty": "MEDIUM",
    "isExercise": false,
    "options": []
  },
  {
    "questionNo": 1,
    "textUrdu": "سورۃ طہ کی آیات ہیں:",
    "textEnglish": "The number of verses (Ayaat) in Surah Taha is:",
    "textArabic": null,
    "arabicUrduTranslation": null,
    "arabicEnglishTranslation": null,
    "type": "MCQ",
    "section": "NON_EXERCISE_MCQ",
    "marks": 1,
    "difficulty": "EASY",
    "isExercise": false,
    "options": [
      {"label": "A", "textUrdu": "98", "textEnglish": "98", "isCorrect": false},
      {"label": "B", "textUrdu": "110", "textEnglish": "110", "isCorrect": false},
      {"label": "C", "textUrdu": "125", "textEnglish": "125", "isCorrect": false},
      {"label": "D", "textUrdu": "135", "textEnglish": "135", "isCorrect": true}
    ]
  },
  {
    "questionNo": 1,
    "textUrdu": "لفظ صَدْرِی کا معنی لکھیں",
    "textEnglish": "Write the meaning of the word: Sadri",
    "textArabic": "صَدْرِی",
    "arabicUrduTranslation": null,
    "arabicEnglishTranslation": null,
    "type": "WORD_MEANING",
    "section": "WORD_MEANING",
    "marks": 1,
    "difficulty": "EASY",
    "isExercise": false,
    "options": []
  },
  {
    "questionNo": 2,
    "textUrdu": "لفظ یَسِّرْ کا معنی لکھیں",
    "textEnglish": "Write the meaning of the word: Yassir",
    "textArabic": "یَسِّرْ",
    "arabicUrduTranslation": null,
    "arabicEnglishTranslation": null,
    "type": "WORD_MEANING",
    "section": "WORD_MEANING",
    "marks": 1,
    "difficulty": "EASY",
    "isExercise": false,
    "options": []
  },
  {
    "questionNo": 3,
    "textUrdu": "لفظ اَخِی کا معنی لکھیں",
    "textEnglish": "Write the meaning of the word: Akhi",
    "textArabic": "اَخِی",
    "arabicUrduTranslation": null,
    "arabicEnglishTranslation": null,
    "type": "WORD_MEANING",
    "section": "WORD_MEANING",
    "marks": 1,
    "difficulty": "EASY",
    "isExercise": false,
    "options": []
  }
];

async function main() {
  console.log('Cleaning up old Surah Taha questions...');
  await prisma.question.deleteMany({
    where: {
      subject: 'Tarjuma Tul Quran',
      chapter: 3,
      className: '9'
    }
  });

  console.log('Uploading Advanced Surah Taha questions...');
  let count = 0;

  for (const q of advancedQuestions) {
    await prisma.question.create({
      data: {
        textEnglish: q.textEnglish,
        textUrdu: q.textUrdu,

        textArabic: q.textArabic,
        type: ['MCQ', 'SHORT', 'LONG'].includes(q.type) ? q.type : (q.type === 'LONG' ? 'LONG' : 'SHORT'),

        section: q.section,
        arabicUrduTranslation: q.arabicUrduTranslation,
        arabicEnglishTranslation: q.arabicEnglishTranslation,
        subject: 'Tarjuma Tul Quran',
        className: '9',
        board: 'LAHORE',
        chapter: 3,
        chapterName: 'Surah Taha | سورۃ طہ',
        marks: q.marks || 1,
        difficulty: q.difficulty,
        isExercise: q.isExercise,
        verified: true,
        options: q.type === 'MCQ' ? {
          create: q.options.map(opt => ({
            label: opt.label,
            textEnglish: opt.textEnglish,
            textUrdu: opt.textUrdu,

            isCorrect: opt.isCorrect || false
          }))
        } : undefined
      }
    });
    count++;
  }

  console.log(`Successfully uploaded ${count} advanced questions for Surah Taha.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
