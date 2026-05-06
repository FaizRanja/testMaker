const { GoogleGenerativeAI } = require('@google/generative-ai');
const fs = require('fs');
const dotenv = require('dotenv');
const path = require('path');

dotenv.config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

async function testExtraction() {
  const filePath = path.join(__dirname, '../public/uploads/1777822725731_1._9th_Tarjuma_Tul_Quran_(Surah_Maryam)_Notes_(Ustad360.com).pdf');
  
  if (!fs.existsSync(filePath)) {
    console.error("PDF File not found at:", filePath);
    return;
  }

  console.log("Reading PDF file...");
  const fileBuffer = fs.readFileSync(filePath);
  const base64Data = fileBuffer.toString('base64');

  console.log("Initializing Gemini 1.5 Flash...");
  const model = genAI.getGenerativeModel({ model: 'gemini-flash-latest' });


  const prompt = `
You are an expert Pakistani exam question extractor.
This PDF contains text in Urdu, Arabic, or English.
You can read all three languages natively.

Extract 3-5 sample questions from this PDF and return ONLY a valid JSON array.
Rules:
- No markdown
- No backticks  
- No explanation
- Pure JSON array only

Each question object must have exactly these fields:
{
  "text": "Question in English",
  "textUrdu": "سوال اردو میں",
  "type": "MCQ or SHORT or LONG",
  "marks": 1,
  "difficulty": "EASY",
  "isExercise": true,
  "options": [
    { "label": "A", "text": "English option", "textUrdu": "اردو آپشن", "isCorrect": false },
    { "label": "B", "text": "English option", "textUrdu": "اردو آپشن", "isCorrect": false },
    { "label": "C", "text": "English option", "textUrdu": "اردو آپشن", "isCorrect": false },
    { "label": "D", "text": "English option", "textUrdu": "اردو آپشن", "isCorrect": true }
  ]
}
`;

  try {
    console.log("Sending to Gemini (this may take 10-20 seconds)...");
    const result = await model.generateContent([
      {
        inlineData: {
          data: base64Data,
          mimeType: 'application/pdf'
        }
      },
      { text: prompt }
    ]);

    const response = await result.response;
    const text = response.text();
    console.log("--- RAW RESPONSE START ---");
    console.log(text);
    console.log("--- RAW RESPONSE END ---");

    const cleaned = text.replace(/```json/g, '').replace(/```/g, '').trim();
    const json = JSON.parse(cleaned);
    console.log("Successfully parsed JSON!");
    console.log("Count:", json.length);
    console.log("First Question Sample:", JSON.stringify(json[0], null, 2));

  } catch (error) {
    console.error("Extraction Failed!");
    console.error(error);
  }
}

testExtraction();
