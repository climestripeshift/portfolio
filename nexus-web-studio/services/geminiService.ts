
import { GoogleGenAI, Type } from "@google/genai";
import { AIPlanResult } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function generateProjectPlan(userIdea: string): Promise<AIPlanResult> {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `I want to build a website for: ${userIdea}. Provide a structured plan including potential pages, features, tech stack, and estimated development time.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          pages: { type: Type.ARRAY, items: { type: Type.STRING } },
          features: { type: Type.ARRAY, items: { type: Type.STRING } },
          techStack: { type: Type.STRING },
          estimatedTime: { type: Type.STRING }
        },
        required: ["title", "pages", "features", "techStack", "estimatedTime"]
      }
    }
  });

  try {
    return JSON.parse(response.text);
  } catch (error) {
    console.error("Failed to parse Gemini response:", error);
    throw new Error("Could not generate plan.");
  }
}
