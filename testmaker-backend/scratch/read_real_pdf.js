const { GoogleGenerativeAI } = require('@google/generative-ai');
const fs = require('fs');
const path = require('path');
const dotenv = require('dotenv');

dotenv.config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

async function readRealPDF() {
  const fileName = '1777822725731_1._9th_Tarjuma_Tul_Quran_(Surah_Maryam)_Notes_(Ustad360.com).pdf';
  const filePath = path.join(__dirname, '../public/uploads', fileName);

  if (!fs.existsSync(filePath)) {
    console.error("File not found at:", filePath);
    return;
  }

  console.log("Reading real PDF content...");
  const fileBuffer = fs.readFileSync(filePath);
  const base64Data = fileBuffer.toString('base64');

  // Using 2.0-flash-lite as it was the most reliable in our probe
  const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash-lite' });

  const prompt = `
You are an expert Pakistani exam question extractor.
Read this PDF (Surah Maryam notes/past paper).
Extract 5-10 REAL questions (MCQs and Short Questions) exactly as they appear in the PDF.
Return them as a JSON array.

Structure:
{
  "text": "English question",
  "textUrdu": "سوال اردو میں",
  "type": "MCQ or SHORT",
  "options": [] // for MCQ
}
`;

  try {
    console.log("Extracting real data from PDF (this may take 20-30s)...");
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
    
    console.log("--- EXTRACTED REAL QUESTIONS FROM PDF ---");
    console.log(text);
    console.log("------------------------------------------");

  } catch (error) {
    console.error("Failed to read PDF:", error.message);
  }
}

readRealPDF();
