
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { Message } from "../types";

export const chatWithGemini = async (prompt: string, history: Message[]): Promise<string> => {
  try {
    // Luôn ưu tiên API_KEY từ môi trường hệ thống cho các demo trực tiếp
    // nhưng có thể fallback về local key nếu cần thiết trong các dự án thực tế mở rộng
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
    
    // Sử dụng gemini-3-flash-preview cho tốc độ và hiệu quả cao
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: [
        ...history.map(m => ({
          role: m.role,
          parts: [{ text: m.content }]
        })),
        { role: 'user', parts: [{ text: prompt }] }
      ],
      config: {
        temperature: 0.7,
        topP: 0.95,
        topK: 40,
        maxOutputTokens: 2048,
      }
    });

    return response.text || "Xin lỗi, tôi không nhận được phản hồi từ hệ thống.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("Không thể kết nối với Gemini. Vui lòng kiểm tra API Key của bạn.");
  }
};
