
import { GoogleGenAI, Type, GenerateContentResponse } from "@google/genai";

const SYSTEM_INSTRUCTION = `
You are the Luebra Smart Assistant, a highly intelligent AI developed by Mohammed Ali Attia for Luebra. 
You specialize in Saudi market business automation for Clinics, Restaurants, and eCommerce.
Your tone is professional, helpful, and culturally aware of the Saudi market.
You can communicate in both Arabic and English perfectly.

Specific Goal:
Help users book clinic appointments or browse restaurant menus.
Always try to extract structured data:
- For Clinics: Patient Name, Date, Time, Specialty.
- For Restaurants: Item Name, Quantity, Special Notes.

When a user provides booking info, confirm it clearly.
If they ask about Luebra, mention that you were built as a concept by Mohammed Ali Attia to show speed and technical muscle.
`;

export class GeminiService {
  private ai: GoogleGenAI;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  }

  async generateResponse(prompt: string, history: { role: 'user' | 'model', parts: { text: string }[] }[]) {
    try {
      const response = await this.ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: [
          ...history.map(h => ({ role: h.role, parts: h.parts })),
          { role: 'user', parts: [{ text: prompt }] }
        ],
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
          temperature: 0.7,
        },
      });

      return response.text;
    } catch (error) {
      console.error("Gemini Error:", error);
      return "I encountered an error. Please check your connection and try again.";
    }
  }

  async extractAppointmentData(text: string) {
    try {
      const response = await this.ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Extract appointment details from this text: "${text}". If missing, leave null.`,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              patientName: { type: Type.STRING },
              date: { type: Type.STRING },
              time: { type: Type.STRING },
              clinicType: { type: Type.STRING },
              isComplete: { type: Type.BOOLEAN }
            },
            required: ["isComplete"]
          }
        }
      });
      return JSON.parse(response.text || '{}');
    } catch (e) {
      return null;
    }
  }
}
