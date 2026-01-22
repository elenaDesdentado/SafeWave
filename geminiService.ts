
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getSafetyAdvice = async (alertTitle: string, alertDescription: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Provide 3 short, punchy safety steps for the following alert: "${alertTitle} - ${alertDescription}". Focus on immediate life-saving actions.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            steps: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Three immediate safety steps"
            },
            riskLevel: {
              type: Type.STRING,
              description: "High, Medium, or Low"
            }
          },
          required: ["steps", "riskLevel"]
        },
      },
    });

    if (response.text) {
      return JSON.parse(response.text.trim());
    }
    return null;
  } catch (error) {
    console.error("Gemini Error:", error);
    return {
      steps: ["Stay indoors", "Keep away from windows", "Monitor local news"],
      riskLevel: "High"
    };
  }
};
