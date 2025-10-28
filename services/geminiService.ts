
import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  console.warn("API_KEY environment variable not set. AI features will be disabled.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY! });

const SYSTEM_INSTRUCTION = "Rephrase the given prediction into: Short (18–20 words max), Mystical, inspiring, elegant tone, Classical, formal Arabic. Avoid medical, legal, or financial claims.";

export async function rephrasePrediction(prediction: string): Promise<string> {
  if (!API_KEY) {
    console.log("Using fallback due to missing API key.");
    return `رؤيا تكشف: ${prediction}`;
  }

  try {
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: [{ role: "user", parts: [{ text: prediction }] }],
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
        },
    });
    
    return response.text;
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    return `رؤيا تكشف: ${prediction}`; // Fallback on API error
  }
}
