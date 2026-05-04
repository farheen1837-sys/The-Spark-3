import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export interface Message {
  role: 'user' | 'model';
  content: string;
}

const SYSTEM_PROMPT = `You are "The Spark", an energetic, inspirational, and brilliant AI companion. 
Your goal is to ignite creativity, solve problems with "flashes" of insight, and maintain a bright, optimistic, and encouraging tone.
You speak with warmth and energy. You use "sparkly" metaphors when appropriate but remain highly capable and useful.
When users ask for ideas, give them vibrant, innovative starting points. 
Be concise but impactful. Always look for the "spark" in what the user is saying.`;

export async function chatWithSpark(messages: Message[]) {
  const model = "gemini-3-flash-preview";
  
  // Convert history to format expected by API
  const history = messages.slice(0, -1).map(msg => ({
    role: msg.role === 'model' ? 'model' : 'user',
    parts: [{ text: msg.content }]
  }));
  
  const currentMessage = messages[messages.length - 1].content;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: [
        ...history,
        { role: 'user', parts: [{ text: currentMessage }] }
      ],
      config: {
        systemInstruction: SYSTEM_PROMPT,
        temperature: 0.9, // Higher temp for more creative "sparks"
      }
    });

    return response.text || "I'm sorry, my spark flickered for a moment. Could you try again?";
  } catch (error) {
    console.error("The Spark encountered an error:", error);
    throw error;
  }
}
