require('dotenv').config();

async function testRawFetch() {
  const apiKey = process.env.GEMINI_API_KEY;
  // Try v1 instead of v1beta
  const url = `https://generativelanguage.googleapis.com/v1/models/gemini-1.5-flash:generateContent?key=${apiKey}`;
  
  console.log("Testing raw fetch to v1 endpoint...");
  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: "ping" }] }]
      })
    });
    const data = await response.json();
    console.log("Status:", response.status);
    console.log("Data:", JSON.stringify(data, null, 2));
  } catch (e) {
    console.log("Fetch failed:", e.message);
  }
}

testRawFetch();
