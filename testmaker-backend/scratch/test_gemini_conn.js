const { GoogleGenerativeAI } = require("@google/generative-ai");
require('dotenv').config();

async function testGemini() {
  const apiKey = process.env.GEMINI_API_KEY;
  const genAI = new GoogleGenerativeAI(apiKey);
  // Using the model name found in the user's available list
  const modelName = "gemini-2.0-flash";
  
  console.log(`Testing future model: ${modelName}...`);
  try {
    const model = genAI.getGenerativeModel({ model: modelName });
    const result = await model.generateContent("ping");
    const response = await result.response;
    console.log(`✅ ${modelName} works! Response: ${response.text()}`);
  } catch (e) {
    console.log(`❌ ${modelName} failed: ${e.message}`);
    console.error(e);
  }
}

testGemini();
