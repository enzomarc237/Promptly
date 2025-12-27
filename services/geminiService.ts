
import { GoogleGenAI, GenerateContentResponse, Type } from "@google/genai";
import { GEMINI_MODELS } from "../constants";

export class GeminiService {
  /**
   * Generates a fresh client instance before each request to ensure current environment configuration is used.
   * Following guidelines: always use { apiKey: process.env.API_KEY }.
   */
  private getClient() {
    return new GoogleGenAI({ apiKey: process.env.API_KEY });
  }

  async optimizePrompt(prompt: string, mode: 'fast' | 'deep') {
    const ai = this.getClient();
    const modelName = mode === 'fast' ? GEMINI_MODELS.FAST : GEMINI_MODELS.PRO;
    
    // Set up thinking configuration if deep reasoning mode is requested.
    // Thinking budget of 32768 is appropriate for Gemini 3 Pro models.
    const config = mode === 'deep' ? { thinkingConfig: { thinkingBudget: 32768 } } : {};

    const response = await ai.models.generateContent({
      model: modelName,
      contents: `You are an expert prompt engineer. Optimize the following prompt to be more effective, clear, and detailed: "${prompt}"`,
      config,
    });

    // Access the .text property directly (not a method).
    return response.text;
  }

  async searchGrounding(query: string) {
    const ai = this.getClient();
    const response = await ai.models.generateContent({
      model: GEMINI_MODELS.SEARCH,
      contents: query,
      config: {
        tools: [{ googleSearch: {} }],
      },
    });

    const text = response.text;
    // Extract website URLs from grounding chunks as required by the search grounding guidelines.
    const links = response.candidates?.[0]?.groundingMetadata?.groundingChunks?.map((chunk: any) => ({
      uri: chunk.web?.uri,
      title: chunk.web?.title
    })).filter((l: any) => l.uri) || [];

    return { text, links };
  }

  async chat(message: string, history: any[]) {
    const ai = this.getClient();
    const chat = ai.chats.create({
      model: GEMINI_MODELS.PRO,
      config: {
        systemInstruction: "You are Promptly, a senior AI Architect specialized in prompt engineering and LLM orchestration.",
      },
    });

    // chat.sendMessage accepts the message parameter directly.
    const response = await chat.sendMessage({ message });
    return response.text;
  }

  async quickAnalyze(text: string) {
    const ai = this.getClient();
    const response = await ai.models.generateContent({
      model: GEMINI_MODELS.FAST,
      contents: `Quickly summarize this text in 2 sentences and extract 3 key tags: ${text}`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            summary: { 
              type: Type.STRING,
              description: 'A 2-sentence summary of the input text.'
            },
            tags: { 
              type: Type.ARRAY, 
              items: { type: Type.STRING },
              description: 'A list of 3 relevant tags.'
            }
          },
          required: ["summary", "tags"]
        }
      }
    });

    const jsonStr = response.text?.trim() || '{}';
    try {
      return JSON.parse(jsonStr);
    } catch (e) {
      console.error("Failed to parse quick analysis JSON:", e);
      return { summary: "", tags: [] };
    }
  }
}

export const gemini = new GeminiService();
