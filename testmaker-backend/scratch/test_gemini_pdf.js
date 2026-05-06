const { GoogleGenerativeAI } = require('@google/generative-ai');
const fs = require('fs');
const dotenv = require('dotenv');
dotenv.config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

async function testExtraction() {
  const filePath = 'public/uploads/1777822725731_1._9th_Tarjuma_Tul_Quran_(Surah_Maryam)_Notes_(Ustad360.com).pdf';
  
  if (!fs.existsSync(filePath)) {
    console.error('File not found:', filePath);
    return;
  }

  const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
  const prompt = `You are an expert Pakistani exam question extractor.
Extract ALL questions and return ONLY a valid JSON array.
No markdown, no backticks, no explanation — pure JSON only.`;

  try {
    console.log('Sending to Gemini...');
    const result = await model.generateContent([
      { inlineData: { data: fs.readFileSync(filePath).toString('base64'), mimeType: 'application/pdf' } },
      { text: prompt }
    ]);
    console.log('Gemini Response:', result.response.text());
  } catch (err) {
    console.error('Gemini Error:', err);
  }
}

testExtraction();
