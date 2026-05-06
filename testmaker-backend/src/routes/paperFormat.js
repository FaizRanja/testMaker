const express = require('express');
const { GoogleGenerativeAI } = require('@google/generative-ai');

const router = express.Router();
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// @route   POST /api/papers/format
// @desc    Format exam paper using Gemini 1.5 Flash
router.post('/', async (req, res) => {
  try {
    const { 
      questions, 
      language, 
      subject, 
      className, 
      board, 
      schoolName, 
      mcqCount, 
      shortCount, 
      longCount 
    } = req.body;

    if (!questions || !Array.isArray(questions)) {
      return res.status(400).json({ message: 'Questions array is required' });
    }

    // Initialize Gemini 1.5 Flash
    const model = genAI.getGenerativeModel({ model: "gemini-flash-latest" });



    // Dynamic mark calculation (MCQ=1, Short=2, Long=5/8)
    // We'll follow the example structure's marks if possible
    const total = (parseInt(mcqCount) * 1) + (parseInt(shortCount) * 2) + (parseInt(longCount) * 8);

    let prompt = "";

    if (language === 'urdu') {
      prompt = `You are a Punjab Board Pakistan exam paper formatter.
Format the complete paper in URDU ONLY using Nastaliq script.
Use this exact structure:

سکول/کالج کا نام: ${schoolName}
مضمون: ${subject} | جماعت: ${className} | بورڈ: ${board} بورڈ
کل نمبر: ${total} | وقت: 2:30 گھنٹے

سیکشن الف — معروضی (کل نمبر: ${parseInt(mcqCount) * 1})
درست جواب پر دائرہ لگائیں:
1. [MCQ textUrdu]
   الف۔ [A textUrdu]  ب۔ [B textUrdu]  ج۔ [C textUrdu]  د۔ [D textUrdu]

سیکشن ب — مختصر سوالات (کل نمبر: ${parseInt(shortCount) * 2})
کوئی 6 سوالات 9 میں سے حل کریں:
سوال 2۔  i. [short textUrdu]
          ii. [short textUrdu]

سیکشن ج — تفصیلی سوالات (کل نمبر: ${parseInt(longCount) * 8})
کوئی 3 سوالات 5 میں سے حل کریں:
سوال 5۔ [long textUrdu] (8)`;
    } else if (language === 'english') {
      prompt = `Format the complete paper in ENGLISH ONLY.
Use this exact structure:

School: ${schoolName}
Subject: ${subject} | Class: ${className} | Board: ${board}
Total Marks: ${total} | Time: 2:30 Hours

SECTION A — OBJECTIVE (Total Marks: ${parseInt(mcqCount) * 1})
Circle the correct answer:
1. [MCQ text]
   A. [A]  B. [B]  C. [C]  D. [D]

SECTION B — SHORT QUESTIONS (Total Marks: ${parseInt(shortCount) * 2})
Attempt 6 out of 9:
Q.2  i. [short text]
     ii. [short text]

SECTION C — LONG QUESTIONS (Total Marks: ${parseInt(longCount) * 8})
Attempt 3 out of 5:
Q.5  [long text] (8)`;
    } else if (language === 'both') {
      prompt = `Format bilingual paper. Urdu first (RTL), English below in parentheses.
Paper header in both languages.
Each question: Urdu text on top, English translation below in (parentheses).
MCQ options: اردو آپشن (English option)`;
    }

    const finalPrompt = `${prompt}

Here are the questions: ${JSON.stringify(questions)}
Return ONLY the formatted paper text. No explanation.`;

    const result = await model.generateContent(finalPrompt);
    const response = await result.response;
    const formattedPaper = response.text();

    res.json({ 
      formattedPaper, 
      language 
    });

  } catch (error) {
    console.error('[PAPER FORMAT] AI Error, falling back to local formatting:', error);
    
    // Fallback to local formatting if AI fails
    const { questions, language, subject, className, board, schoolName, mcqCount, shortCount, longCount } = req.body;
    const total = (parseInt(mcqCount) * 1) + (parseInt(shortCount) * 2) + (parseInt(longCount) * 8);
    
    const formattedPaper = localFormat(questions, language, subject, className, board, schoolName, total);
    
    res.json({ 
      formattedPaper, 
      language,
      isFallback: true 
    });
  }
});

/**
 * Local Fallback Formatter
 */
function localFormat(questions, language, subject, className, board, schoolName, total) {
  let output = "";
  const isUrdu = language === 'urdu' || language === 'both';

  // Header
  output += `==========================================\n`;
  output += `         ${schoolName.toUpperCase()}\n`;
  output += `==========================================\n`;
  
  if (isUrdu) {
    output += `مضمون: ${subject} | جماعت: ${className} | بورڈ: ${board}\n`;
    output += `کل نمبر: ${total} | وقت: 2:30 گھنٹے\n\n`;
  } else {
    output += `Subject: ${subject} | Class: ${className} | Board: ${board}\n`;
    output += `Total Marks: ${total} | Time: 2:30 Hours\n\n`;
  }

  const mcqs = questions.filter(q => q.type === 'MCQ');
  const shorts = questions.filter(q => q.type === 'SHORT');
  const longs = questions.filter(q => q.type === 'LONG');

  // Section A
  output += isUrdu ? "حصہ اول (معروضی طرز)\n" : "SECTION A (OBJECTIVE TYPE)\n";
  output += "------------------------------------------\n";
  mcqs.forEach((q, i) => {
    output += `${i+1}. ${isUrdu ? (q.textUrdu || q.text) : q.text}\n`;
    if (q.options) {
      output += "   ";
      q.options.forEach(opt => {
        output += `(${opt.label}) ${isUrdu ? (opt.textUrdu || opt.text) : opt.text}    `;
      });
      output += "\n";
    }
  });

  // Section B
  output += isUrdu ? "\nحصہ دوم (مختصر سوالات)\n" : "\nSECTION B (SHORT QUESTIONS)\n";
  output += "------------------------------------------\n";
  shorts.forEach((q, i) => {
    output += `${i+1}. ${isUrdu ? (q.textUrdu || q.text) : q.text}\n`;
  });

  // Section C
  output += isUrdu ? "\nحصہ سوم (تفصیلی سوالات)\n" : "\nSECTION C (LONG QUESTIONS)\n";
  output += "------------------------------------------\n";
  longs.forEach((q, i) => {
    output += `${i+1}. ${isUrdu ? (q.textUrdu || q.text) : q.text} (8)\n`;
  });

  return output;
}

module.exports = router;

