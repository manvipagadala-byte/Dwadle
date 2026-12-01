import { GoogleGenerativeAI } from "@google/generative-ai";

const DEFAULT_MODEL = "gemini-2.5-flash";

function stripFences(text: string): string {
  return text.replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/i, "").trim();
}

/** Calls Gemini in JSON mode. Lazy: key is read at call time so a missing key gives a clear error. */
export async function generateJSON<T>(prompt: string, temperature = 0.9): Promise<T> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is not set. Get a free key at https://aistudio.google.com/app/apikey");
  }
  const genAI = new GoogleGenerativeAI(apiKey);
  const model = genAI.getGenerativeModel({
    model: process.env.GEMINI_MODEL || DEFAULT_MODEL,
    generationConfig: { temperature, responseMimeType: "application/json" },
  });

  let text = "";
  try {
    const result = await model.generateContent(prompt);
    text = result.response.text();
  } catch (err) {
    throw new Error(`Gemini request failed: ${(err as Error).message}`);
  }
  try {
    return JSON.parse(stripFences(text)) as T;
  } catch {
    throw new Error(`Gemini did not return valid JSON. Raw: ${text.slice(0, 200)}`);
  }
}
