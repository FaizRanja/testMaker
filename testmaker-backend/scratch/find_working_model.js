const { GoogleGenerativeAI } = require("@google/generative-ai");
require('dotenv').config();

async function findWorkingModel() {
  const apiKey = process.env.GEMINI_API_KEY;
  const genAI = new GoogleGenerativeAI(apiKey);
  
  // This is a list of common models. We'll try them until one works.
  const candidates = [
    "gemini-1.5-flash",
    "gemini-1.5-pro",
    "gemini-1.0-pro",
    "gemini-pro",
    "gemini-flash-latest",
    "gemini-pro-latest"
  ];
  
  console.log("Searching for a working Gemini model...");
  for (const modelName of candidates) {
    try {
      console.log(`Checking ${modelName}...`);
      const model = genAI.getGenerativeModel({ model: modelName });
      const result = await model.generateContent("ping");
      await result.response;
      console.log(`✅ FOUND WORKING MODEL: ${modelName}`);
      return modelName;
    } catch (e) {
      console.log(`❌ ${modelName} failed: ${e.message} (Status: ${e.status})`);
    }
  }
  console.log("No working models found.");
  return null;
}

findWorkingModel();
