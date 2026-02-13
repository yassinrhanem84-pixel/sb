
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getAIPropertyAdvice = async (userDescription: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `The user is looking for a home and says: "${userDescription}". 
      As a world-class real estate expert, provide a summary of what they are looking for, 
      suggest 3 key features they should prioritize, and give one piece of expert advice for this specific search.
      Format the response clearly.`,
      config: {
        temperature: 0.7,
      },
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "I'm having trouble connecting to my real estate knowledge base right now. Please try again in a moment.";
  }
};

export const getSmartSearchFilters = async (prompt: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Extract search parameters from this request: "${prompt}".`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            location: { type: Type.STRING },
            minPrice: { type: Type.NUMBER },
            maxPrice: { type: Type.NUMBER },
            propertyType: { type: Type.STRING },
            minBeds: { type: Type.NUMBER },
          },
          required: ["location"]
        }
      }
    });
    return JSON.parse(response.text);
  } catch (error) {
    console.error("AI Filtering Error:", error);
    return null;
  }
};
