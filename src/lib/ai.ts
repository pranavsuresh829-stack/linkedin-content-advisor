import { GoogleGenerativeAI } from '@google/generative-ai';

let client: GoogleGenerativeAI | null = null;

function getClient(): GoogleGenerativeAI {
  if (!process.env.GEMINI_API_KEY) {
    throw new Error(
      'GEMINI_API_KEY is not set. Get a free key at https://aistudio.google.com/apikey, add it to .env.local, and restart the dev server.'
    );
  }
  if (!client) {
    client = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
  }
  return client;
}

export const MODEL = process.env.GEMINI_MODEL || 'gemini-2.0-flash';

export async function complete(system: string, userMessage: string, maxTokens = 1024): Promise<string> {
  const genAI = getClient();
  const model = genAI.getGenerativeModel({
    model: MODEL,
    systemInstruction: system,
    generationConfig: { maxOutputTokens: maxTokens },
  });
  const result = await model.generateContent(userMessage);
  return result.response.text();
}
