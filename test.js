import { GoogleGenerativeAI } from "@google/generative-ai";

const apiKey = 'AIzaSyB3nSUVynxjYlxHHuzlklje2D1zAEQBZEA';

if (!apiKey) {
  console.error("Error: GEMINI_API_KEY environment variable not set");
  process.exit(1);
}

const genAI = new GoogleGenerativeAI(apiKey);

async function testGemini() {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
    const result = await model.generateContent("Say hello!");
    console.log("Response:", result.response.text());
  } catch (error) {
    console.error("Error:", error.message);
  }
}

testGemini();
