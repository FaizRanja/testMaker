const { GoogleGenerativeAI } = require('@google/generative-ai');
const dotenv = require('dotenv');
dotenv.config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

async function listModels() {
  try {
    // There is no direct listModels in the client SDK like this usually, 
    // but we can test a simple text prompt to see if the model is found.
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
    const result = await model.generateContent("test");
    console.log("Success:", result.response.text());
  } catch (err) {
    console.error("Error Code:", err.status);
    console.error("Error Message:", err.message);
  }
}

listModels();
