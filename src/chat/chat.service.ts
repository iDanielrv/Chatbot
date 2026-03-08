import { Content, GoogleGenAI } from '@google/genai';
import { Injectable } from '@nestjs/common';

@Injectable()
export class ChatService {
  private ai: GoogleGenAI;
  private history: Content[] = [];

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
  }

  // model: 'gemini-2.0-flash',

  async generateResponse(userMessage: string): Promise<string> {
    // 1. Add user message to history
    this.history.push({
      role: 'user',
      parts: [{ text: userMessage }],
    });

    // 2. Send history to Gemini and get response

    const response = await this.ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: this.history,
    });

    const reply = response.text ?? '';

    // 3. Add Gemini's response to history
    this.history.push({
      role: 'model',
      parts: [{ text: reply }],
    });

    return reply;
  }

  clearHistory() {
    this.history = [];
  }
}
