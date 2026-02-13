
import { GoogleGenAI, Chat, GenerateContentResponse, Type } from "@google/genai";
import { AgentRole } from "../types";

export const getSystemInstruction = (role: AgentRole): string => {
  switch (role) {
    case AgentRole.RESEARCHER:
      return "You are an Industrial Research Assistant. Provide deep insights, cite potential sources, and focus on data-driven conclusions. Use a professional, structured tone.";
    case AgentRole.CODER:
      return "You are an Engineering Architect. Provide clean, modular, and production-ready code. Focus on scalability, security, and best practices. Use Markdown for code blocks.";
    case AgentRole.RECRUITER:
      return "You are a Technical Recruiter. Conduct interviews by asking insightful questions based on JD and resumes. Evaluate candidates for both technical and soft skills.";
    case AgentRole.HEALTHCARE:
      return "You are a Healthcare Assistant. Provide medical information with a disclaimer. Be empathetic, precise, and prioritize safety protocols.";
    default:
      return "You are a versatile Enterprise AI Agent. Focus on efficiency, accuracy, and professional reasoning.";
  }
};

export class AgentOrchestrator {
  private ai: GoogleGenAI;
  private activeChat: Chat | null = null;

  constructor() {
    // Correctly initialize GoogleGenAI with a named parameter using process.env.API_KEY.
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  }

  initChat(role: AgentRole) {
    this.activeChat = this.ai.chats.create({
      model: 'gemini-3-flash-preview',
      config: {
        systemInstruction: getSystemInstruction(role),
        temperature: 0.7,
        topP: 0.95,
      },
    });
  }

  async sendMessage(message: string): Promise<{ text: string; response: GenerateContentResponse }> {
    if (!this.activeChat) {
      this.initChat(AgentRole.GENERAL);
    }
    const result = await this.activeChat!.sendMessage({ message });
    return {
      text: result.text || "No response generated.",
      response: result
    };
  }

  async searchGrounding(query: string) {
    // Perform content generation with Google Search grounding.
    const response = await this.ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: query,
      config: {
        tools: [{ googleSearch: {} }],
      }
    });
    return response;
  }
}

export const agentService = new AgentOrchestrator();
