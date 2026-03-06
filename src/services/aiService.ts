import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export const getAIResponse = async (message: string, lang: 'en' | 'zh' = 'en') => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.0-flash",
      contents: [
        {
          role: "user",
          parts: [{ text: `You are the AI Mentor for AreteSFA and Future Laboratory. 
          Your goal is to answer questions about Search Funds, the ecosystem, and its methodologies.
          Key terms: BoardX, EIR, AI Agents, Matching Engine, 3DS, EDP, ISA, OPC, Scenius, RAIN.
          
          Please respond in ${lang === 'zh' ? 'Chinese' : 'English'}.
          
          User Question: ${message}` }]
        }
      ],
      config: {
        systemInstruction: `You are a professional, high-end AI mentor. Keep answers concise, professional, and insightful. Respond in the language requested: ${lang === 'zh' ? 'Chinese' : 'English'}.`
      }
    });
    return response.text;
  } catch (error) {
    console.error("AI Error:", error);
    return "I'm sorry, I'm having trouble connecting to my knowledge base right now.";
  }
};
