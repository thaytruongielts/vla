
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function validateWithAI(
  original: string,
  keyword: string,
  target: string,
  userAnswer: string
): Promise<{ isCorrect: boolean; feedback: string }> {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `
        Original: ${original}
        Keyword: ${keyword}
        Standard Answer: ${target}
        User Answer: ${userAnswer}
        
        Compare the User Answer to the Standard Answer. English transformations often have slight variations in punctuation or valid synonyms. 
        Return JSON indicating if it is correct (meaning it preserves the meaning and uses the keyword correctly) and a brief feedback in Vietnamese.
      `,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            isCorrect: { type: Type.BOOLEAN },
            feedback: { type: Type.STRING }
          },
          required: ["isCorrect", "feedback"]
        }
      }
    });

    const result = JSON.parse(response.text || '{}');
    return {
      isCorrect: result.isCorrect ?? false,
      feedback: result.feedback ?? "Không thể xác định."
    };
  } catch (error) {
    // Fallback logic if AI fails
    const cleanUser = userAnswer.trim().toLowerCase().replace(/[.,!?;]$/, "");
    const cleanTarget = target.trim().toLowerCase().replace(/[.,!?;]$/, "");
    return {
      isCorrect: cleanUser === cleanTarget,
      feedback: cleanUser === cleanTarget ? "Đúng rồi!" : "Sai rồi."
    };
  }
}
