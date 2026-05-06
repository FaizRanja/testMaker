const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const questions = [
  {
    "text": "In which Surah is the detailed mention of Hazrat Musa (A.S)?",
    "textUrdu": "حضرت موسیٰ علیہ السلام کا تفصیلی ذکر ہے:",
    "type": "MCQ",
    "marks": 1,
    "difficulty": "EASY",
    "isExercise": true,
    "options": [
      {"label": "A", "text": "In Surah Maryam", "textUrdu": "سورہ مریم میں", "isCorrect": false},
      {"label": "B", "text": "In Surah Taha", "textUrdu": "سورۃ طہ میں", "isCorrect": true},
      {"label": "C", "text": "In Surah Al-Hajj", "textUrdu": "سورۃ الحج میں", "isCorrect": false},
      {"label": "D", "text": "In Surah Al-Anbiya", "textUrdu": "سورۃ الانبیاء میں", "isCorrect": false}
    ]
  },
  {
    "text": "Who became Muslim after listening to Surah Taha?",
    "textUrdu": "سورہ طہ کو سن کر مسلمان ہوئے:",
    "type": "MCQ",
    "marks": 1,
    "difficulty": "EASY",
    "isExercise": true,
    "options": [
      {"label": "A", "text": "Hazrat Umar (R.A)", "textUrdu": "حضرت عمر فاروقؓ", "isCorrect": true},
      {"label": "B", "text": "Hazrat Usman (R.A)", "textUrdu": "حضرت عثمان غنیؓ", "isCorrect": false},
      {"label": "C", "text": "Hazrat Ali (R.A)", "textUrdu": "حضرت علی مرتضیٰؓ", "isCorrect": false},
      {"label": "D", "text": "Hazrat Zubair (R.A)", "textUrdu": "حضرت زبیرؓ", "isCorrect": false}
    ]
  },
  {
    "text": "How should one behave towards those who deny the truth?",
    "textUrdu": "حق کا انکار کرنے والوں کے بارے میں مظاہرہ کرنا چاہیے:",
    "type": "MCQ",
    "marks": 1,
    "difficulty": "MEDIUM",
    "isExercise": true,
    "options": [
      {"label": "A", "text": "Haste", "textUrdu": "جلد بازی کا", "isCorrect": false},
      {"label": "B", "text": "Severe Anger", "textUrdu": "زبردست غصے کا", "isCorrect": false},
      {"label": "C", "text": "Fiery Speech", "textUrdu": "شعلہ بیانی کا", "isCorrect": false},
      {"label": "D", "text": "Patience and Forbearance", "textUrdu": "صبر و تحمل کا", "isCorrect": true}
    ]
  },
  {
    "text": "The greatest miracle of Hazrat Muhammad (PBUH) is:",
    "textUrdu": "حضرت محمد رسول اللہ ﷺ کا سب سے بڑا معجزہ ہے:",
    "type": "MCQ",
    "marks": 1,
    "difficulty": "EASY",
    "isExercise": true,
    "options": [
      {"label": "A", "text": "Blessing in water", "textUrdu": "پانی میں برکت", "isCorrect": false},
      {"label": "B", "text": "Splitting of the moon", "textUrdu": "چاند کے دو ٹکڑے ہونا", "isCorrect": false},
      {"label": "C", "text": "The Event of Miraj", "textUrdu": "واقعہ معراج", "isCorrect": false},
      {"label": "D", "text": "Holy Quran", "textUrdu": "قرآن مجید", "isCorrect": true}
    ]
  },
  {
    "text": "The final decision of real success will be on:",
    "textUrdu": "اصل کامیابی کا فیصلہ ہوگا:",
    "type": "MCQ",
    "marks": 1,
    "difficulty": "EASY",
    "isExercise": true,
    "options": [
      {"label": "A", "text": "The day of result", "textUrdu": "نتیجے کے دن", "isCorrect": false},
      {"label": "B", "text": "The day of Eid", "textUrdu": "عید کے دن", "isCorrect": false},
      {"label": "C", "text": "The Day of Resurrection", "textUrdu": "قیامت کے دن", "isCorrect": true},
      {"label": "D", "text": "The day of Hajj", "textUrdu": "حج کے دن", "isCorrect": false}
    ]
  },
  {
    "text": "Why is this Surah named Surah Taha?",
    "textUrdu": "سورۃ طہ کا یہ نام کیوں رکھا گیا؟",
    "type": "SHORT",
    "marks": 2,
    "difficulty": "MEDIUM",
    "isExercise": true,
    "options": []
  },
  {
    "text": "What is the summary of Surah Taha?",
    "textUrdu": "سورہ طہ کا خلاصہ کیا ہے؟",
    "type": "SHORT",
    "marks": 2,
    "difficulty": "MEDIUM",
    "isExercise": true,
    "options": []
  },
  {
    "text": "Write two scholarly and practical points of Surah Taha.",
    "textUrdu": "سورۃ طہ کے علمی و عملی نکات میں سے دو تحریر کیجیے۔",
    "type": "SHORT",
    "marks": 2,
    "difficulty": "MEDIUM",
    "isExercise": true,
    "options": []
  },
  {
    "text": "Write the meanings of any five of the following Quranic words: Baseer, Lisani, Azri, Qad, Ishrah, Ka, Mananna",
    "textUrdu": "درج ذیل میں سے کوئی سے پانچ قرآنی الفاظ کے معنی لکھیں: بَصِيرٌ ، لِسَانِي ، أَزْرِي ، قَدْ ، اِشْرَحْ ، كَ ، مَنَنَّا",
    "type": "SHORT",
    "marks": 2,
    "difficulty": "MEDIUM",
    "isExercise": true,
    "options": []
  },
  {
    "text": "Translate the given verses idiomatically: 1. Qala Rabbi Ishrah li Sadri, 2. Wa Yassir li Amri, 3. Wahlul Uqdatan min Lisani, 4. Yafqahu Qauli, 5. Waj'al li Waziran min Ahli, 6. Innaka Kunta Bina Baseera",
    "textUrdu": "دی گئی آیات کا با محاورہ ترجمہ لکھیں۔",
    "type": "SHORT",
    "marks": 2,
    "difficulty": "HARD",
    "isExercise": true,
    "options": []
  },
  {
    "text": "Write the introduction and themes of Surah Taha.",
    "textUrdu": "سورۃ طہ کا تعارف اور مضامین تحریر کیجیے۔",
    "type": "LONG",
    "marks": 5,
    "difficulty": "HARD",
    "isExercise": true,
    "options": []
  },
  {
    "text": "Is Surah Taha Makki or Madani and how many verses does it have?",
    "textUrdu": "سورۃ طہ مکی ہے یا مدنی نیز اس کی کتنی آیات ہیں؟",
    "type": "SHORT",
    "marks": 2,
    "difficulty": "EASY",
    "isExercise": false,
    "options": []
  },
  {
    "text": "What is the reason for the naming of Surah Taha?",
    "textUrdu": "سورۃ طہ کی وجہ تسمیہ کیا ہے؟",
    "type": "SHORT",
    "marks": 2,
    "difficulty": "MEDIUM",
    "isExercise": false,
    "options": []
  },
  {
    "text": "What is described in the five Ruku of Surah Taha?",
    "textUrdu": "سورۃ طہ کے پانچ رکوعوں میں کیا بیان ہوا ہے؟",
    "type": "SHORT",
    "marks": 2,
    "difficulty": "MEDIUM",
    "isExercise": false,
    "options": []
  },
  {
    "text": "What did the Holy Prophet (PBUH) say about Surah Taha and a few other Surahs?",
    "textUrdu": "نبی کریم ﷺ نے سورۃ طہ اور چند دوسری سورتوں کے بارے میں کیا فرمایا ہے؟",
    "type": "SHORT",
    "marks": 2,
    "difficulty": "MEDIUM",
    "isExercise": false,
    "options": []
  },
  {
    "text": "What effect did Surah Taha have on Hazrat Umar Farooq (R.A)?",
    "textUrdu": "حضرت عمر فاروقؓ کے اوپر سورۃ طہ کا کیا اثر ہوا؟",
    "type": "SHORT",
    "marks": 2,
    "difficulty": "EASY",
    "isExercise": false,
    "options": []
  },
  {
    "text": "What are the three stages of Hazrat Musa's (A.S) life mentioned in Surah Taha?",
    "textUrdu": "سورۃ طہ میں حضرت موسیٰ علیہ السلام کی زندگی کے تین کون سے مراحل بیان ہوئے ہیں؟",
    "type": "SHORT",
    "marks": 2,
    "difficulty": "HARD",
    "isExercise": false,
    "options": []
  },
  {
    "text": "What is described in the last three Ruku of Surah Taha?",
    "textUrdu": "سورۃ طہ کے آخری تین رکوعوں میں کیا بیان ہوا ہے؟",
    "type": "SHORT",
    "marks": 2,
    "difficulty": "HARD",
    "isExercise": false,
    "options": []
  },
  {
    "text": "What law of Allah is mentioned at the end of Surah Taha?",
    "textUrdu": "سورۃ طہ کے آخر میں اللہ تعالیٰ کا کون سا قانون بیان ہوا ہے؟",
    "type": "SHORT",
    "marks": 2,
    "difficulty": "MEDIUM",
    "isExercise": false,
    "options": []
  },
  {
    "text": "What guidance is there for the people of truth in Surah Taha?",
    "textUrdu": "سورۃ طہ میں حق والوں کے لیے کیا رہنمائی ہے؟",
    "type": "SHORT",
    "marks": 2,
    "difficulty": "MEDIUM",
    "isExercise": false,
    "options": []
  },
  {
    "text": "What does Satan want to do by whispering?",
    "textUrdu": "شیطان وسوسہ ڈال کر کیا کرانا چاہتا ہے؟",
    "type": "SHORT",
    "marks": 2,
    "difficulty": "EASY",
    "isExercise": false,
    "options": []
  },
  {
    "text": "What is the requirement of the fact that Allah has placed modesty in human nature?",
    "textUrdu": "اللہ تعالیٰ نے شرم و حیا کو انسان کی فطرت میں رکھا ہے اس کا تقاضا کیا ہے؟",
    "type": "SHORT",
    "marks": 2,
    "difficulty": "MEDIUM",
    "isExercise": false,
    "options": []
  },
  {
    "text": "What is the loss for those who do not act upon the Holy Quran?",
    "textUrdu": "قرآن مجید پر عمل نہ کرنے والوں کا کیا نقصان ہوتا ہے؟",
    "type": "SHORT",
    "marks": 2,
    "difficulty": "MEDIUM",
    "isExercise": false,
    "options": []
  },
  {
    "text": "Surah Taha is:",
    "textUrdu": "سورۃ طہ ہے:",
    "type": "MCQ",
    "marks": 1,
    "difficulty": "EASY",
    "isExercise": false,
    "options": [
      {"label": "A", "text": "Makki Surah", "textUrdu": "مکی سورت", "isCorrect": true},
      {"label": "B", "text": "Madani Surah", "textUrdu": "مدنی سورت", "isCorrect": false},
      {"label": "C", "text": "Middle Surah", "textUrdu": "درمیانی سورت", "isCorrect": false},
      {"label": "D", "text": "Last Surah", "textUrdu": "آخری سورت", "isCorrect": false}
    ]
  },
  {
    "text": "The verses of Surah Taha are:",
    "textUrdu": "سورۃ طہ کی آیات ہیں:",
    "type": "MCQ",
    "marks": 1,
    "difficulty": "EASY",
    "isExercise": false,
    "options": [
      {"label": "A", "text": "98", "textUrdu": "98", "isCorrect": false},
      {"label": "B", "text": "110", "textUrdu": "110", "isCorrect": false},
      {"label": "C", "text": "125", "textUrdu": "125", "isCorrect": false},
      {"label": "D", "text": "135", "textUrdu": "135", "isCorrect": true}
    ]
  }
];

async function main() {
  console.log('Uploading Surah Taha questions...');
  let count = 0;

  for (const q of questions) {
    await prisma.question.create({
      data: {
        text: q.text,
        textUrdu: q.textUrdu,
        type: q.type,
        marks: q.marks,
        difficulty: q.difficulty,
        subject: 'Tarjuma Tul Quran',
        className: '9',
        board: 'LAHORE',
        chapter: 3,
        chapterName: 'Surah Taha | سورۃ طہ',
        isExercise: q.isExercise,
        verified: true,
        options: q.type === 'MCQ' ? {
          create: q.options.map(opt => ({
            label: opt.label,
            text: opt.text,
            textUrdu: opt.textUrdu,
            isCorrect: opt.isCorrect
          }))
        } : undefined
      }
    });
    count++;
  }

  console.log(`Successfully uploaded ${count} questions for Surah Taha.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
