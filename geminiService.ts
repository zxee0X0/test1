
import { GoogleGenAI, Type } from "@google/genai";
import { TransformationResult } from "./types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function transformSentence(sentence: string): Promise<TransformationResult> {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Transform the following sentence into four distinct perspectives:
    1. Poetry: A beautiful, metaphorical interpretation.
    2. Science: A logical, technical, or analytical breakdown.
    3. Wisdom: A philosophical or ancient proverb-style insight.
    4. Futurism: A high-tech or sci-fi prediction based on the thought.

    The sentence is: "${sentence}"`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          poetry: { type: Type.STRING, description: "Poetic transformation" },
          science: { type: Type.STRING, description: "Scientific transformation" },
          wisdom: { type: Type.STRING, description: "Wise transformation" },
          futurism: { type: Type.STRING, description: "Futuristic transformation" },
        },
        required: ["poetry", "science", "wisdom", "futurism"],
      },
    },
  });

  if (!response.text) {
    throw new Error("Failed to receive a response from the AI.");
  }

  return JSON.parse(response.text.trim());
}
