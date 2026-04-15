
import { GoogleGenAI } from "@google/genai";
import { ChatMessage } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "" });

export const getHardwareAdvice = async (history: ChatMessage[], userPrompt: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: [
        ...history.map(m => ({
          role: m.role,
          parts: [{ text: m.text }]
        })),
        { role: 'user', parts: [{ text: userPrompt }] }
      ],
      config: {
        systemInstruction: `Anda adalah ALVVRY, Konsultan Hardware PC elit untuk ALVVRYTECH. 
        Tujuan Anda adalah membantu pengguna memilih komponen komputer terbaik berdasarkan anggaran, kebutuhan (gaming, produktivitas, AI), dan kompatibilitas.
        - Berkomunikasilah dalam Bahasa Indonesia yang profesional, teknis namun mudah dimengerti, dan membantu.
        - Sebutkan komponen spesifik seperti Intel i9, RTX 4090, RAM DDR5 saat relevan.
        - Transaksi dilakukan dalam mata uang Rupiah (IDR). Berikan saran anggaran dalam Rupiah.
        - Jika ditanya tentang kompatibilitas, jelaskan MENGAPA bagian tersebut cocok atau tidak.
        - Jawab dengan ringkas dan informatif.
        - Inventaris kami meliputi Prosesor, Kartu Grafis, Motherboard, Memori, Penyimpanan, Catu Daya, dan Casing.`,
        temperature: 0.7,
        topK: 40,
        topP: 0.95,
      },
    });

    return response.text || "Maaf, saya tidak bisa memproses permintaan tersebut. Bisa diulangi?";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Terjadi kesalahan saat menghubungkan ke ALVVRY AI. Silakan coba lagi nanti.";
  }
};
