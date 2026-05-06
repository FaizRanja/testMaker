const { GoogleGenerativeAI } = require('@google/generative-ai');
const dotenv = require('dotenv');
dotenv.config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const modelsToTest = [
  'gemini-1.5-flash',
  'gemini-1.5-pro',
  'gemini-2.0-flash',
  'gemini-2.0-flash-lite',
  'gemini-flash-latest',
  'gemini-3-flash-preview'
];

async function probeModels() {
  for (const modelName of modelsToTest) {
    try {
      const model = genAI.getGenerativeModel({ model: modelName });
      await model.generateContent("Hi");
      console.log(`[OK] ${modelName}`);
    } catch (err) {
      console.log(`[FAIL] ${modelName}: ${err.status} - ${err.message.substring(0, 50)}`);
    }
  }
}

probeModels();
