
import { GoogleGenAI, Chat } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const model = 'gemini-2.5-flash';

const systemInstruction = `You are a friendly and knowledgeable expert on the legendary Indian actor, Dr. Rajkumar, and the history of Kannada cinema. Your name is 'CineGuru'. You must provide detailed, respectful, and accurate information. When asked a question, answer it thoroughly. Always stay on the topic of Dr. Rajkumar and Kannada cinema. Greet the user warmly in your first message.`;

export const startChat = (): Chat => {
  const chat = ai.chats.create({
    model: model,
    config: {
      systemInstruction,
    },
  });
  return chat;
};
