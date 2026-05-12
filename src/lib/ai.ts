import { GoogleGenerativeAI } from "@google/generative-ai";

export async function improveBulletPointsWithGemini(description: string, apiKey: string): Promise<string[]> {
  const cleanKey = apiKey.trim();
  if (!cleanKey) throw new Error('API key is missing.');
  if (!description.trim()) throw new Error('Description is empty.');

  const genAI = new GoogleGenerativeAI(cleanKey);
  const model = genAI.getGenerativeModel({ model: "gemini-flash-latest" });

  const prompt = `You are an expert resume writer and career coach. 
Rewrite the following job experience description into 3-4 highly professional, impactful, and ATS-friendly bullet points.
Start each bullet point with a strong action verb. Focus on achievements, metrics, and impact rather than just responsibilities.

Current Description:
${description}

Output ONLY the bullet points, each on a new line starting with a dash (-). Do not include any intro or outro text.`;

  try {
    const result = await model.generateContent(prompt);
    const text = result.response.text();

    if (!text) throw new Error('Failed to parse response from Gemini.');

    // Split into array and clean up
    const bulletPoints = text
      .split('\n')
      .map((line: string) => line.replace(/^-\s*/, '').trim())
      .filter((line: string) => line.length > 0);

    return bulletPoints;
  } catch (error: any) {
    console.error('Error improving with AI:', error);
    if (error.message.includes('Failed to fetch')) {
      throw new Error("Failed to connect to Gemini API. This is usually caused by an AdBlocker (like Brave Shields) blocking the request. Please disable it and try again.");
    }
    throw error;
  }
}

export async function chatWithGemini(
  history: { role: 'user' | 'assistant'; text: string }[],
  resumeContext: any,
  apiKey: string
): Promise<string> {
  const cleanKey = apiKey.trim();
  if (!cleanKey) throw new Error('API key is missing.');

  const genAI = new GoogleGenerativeAI(cleanKey);
  const model = genAI.getGenerativeModel({
    model: "gemini-flash-latest",
    systemInstruction: `You are an expert resume reviewer and career coach helping a user build their resume.
Here is the user's current resume data in JSON format:
${JSON.stringify(resumeContext, null, 2)}

Your goal is to help the user improve their resume. You can propose specific updates to their data.
When you want to suggest a change, first explain why, then provide the update in this EXACT format at the END of your message:
[ACTION]
{
  "type": "UPDATE_PERSONAL_INFO" | "ADD_SKILL" | "UPDATE_SUMMARY" | "ADD_EXPERIENCE",
  "data": { ... }
}
[/ACTION]

Keep your responses concise, professional, and actionable based on modern ATS-friendly best practices.`
  });

  // Convert history to Google AI format
  const contents = history
    .filter((msg, idx) => !(idx === 0 && msg.role === 'assistant'))
    .map((msg) => ({
      role: msg.role === 'user' ? 'user' : 'model',
      parts: [{ text: msg.text }],
    }));

  try {
    const chat = model.startChat({
      history: contents.slice(0, -1),
    });

    const lastMessage = contents[contents.length - 1].parts[0].text;
    const result = await chat.sendMessage(lastMessage!);
    const text = result.response.text();

    return text;
  } catch (error: any) {
    console.error('Error chatting with AI:', error);
    if (error.message.includes('Failed to fetch')) {
      throw new Error("Failed to connect to Gemini API. This is usually caused by an AdBlocker (like Brave Shields) blocking the request. Please disable it and try again.");
    }
    throw error;
  }
}
