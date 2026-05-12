import { GoogleGenerativeAI } from "@google/generative-ai";

async function listModels() {
  const apiKey = process.env.VITE_GEMINI_API_KEY;
  if (!apiKey) {
    console.error("No API key found in .env");
    return;
  }

  console.log("Using API Key:", apiKey.substring(0, 10) + "...");
  const genAI = new GoogleGenerativeAI(apiKey);

  try {
    // The SDK doesn't have a direct listModels but we can try to access the property if it exists 
    // or just try a few known names.
    // Actually, let's try 'gemini-1.5-flash' which is the newest standard.
    
    console.log("Testing gemini-1.5-flash...");
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    const result = await model.generateContent("test");
    console.log("Success with gemini-1.5-flash!");
  } catch (error: any) {
    console.error("Failed with gemini-1.5-flash:", error.message);
  }

  try {
    console.log("Testing gemini-1.0-pro...");
    const model = genAI.getGenerativeModel({ model: "gemini-1.0-pro" });
    const result = await model.generateContent("test");
    console.log("Success with gemini-1.0-pro!");
  } catch (error: any) {
    console.error("Failed with gemini-1.0-pro:", error.message);
  }
}

listModels();
