const { GoogleGenerativeAI } = require('@google/generative-ai');
const dotenv = require('dotenv');
dotenv.config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

async function testQuota() {
  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash-lite' });
    const result = await model.generateContent("Hello, respond with one word.");
    console.log("Success:", result.response.text());
  } catch (err) {
    console.error("Error Code:", err.status);
    console.error("Error Message:", err.message);
  }
}

testQuota();
