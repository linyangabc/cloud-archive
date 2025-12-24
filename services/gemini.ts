
import { GoogleGenAI } from "@google/genai";

const getAIClient = () => {
  return new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
};

/**
 * Generates a professional and poetic project description based on title and theme.
 */
export const generateProjectDescription = async (title: string, theme: string): Promise<string> => {
  const ai = getAIClient();
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Generate a short, poetic, and professional one-sentence description for a creative project titled "${title}" with the theme "${theme}". Focus on mood and artistic intent.`,
      config: {
        temperature: 0.8,
        topP: 0.9,
      }
    });

    return response.text?.trim() || "A journey through the lens of aesthetic discovery.";
  } catch (error) {
    console.error("Gemini API error:", error);
    return "An exploration of visual narratives and spatial harmony.";
  }
};

/**
 * Suggests visual directions or keywords for a project.
 */
export const suggestVisualKeywords = async (title: string, theme: string): Promise<string[]> => {
  const ai = getAIClient();
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Provide 5 artistic keywords or visual styles for a project named "${title}" themed "${theme}". Output only the comma-separated keywords.`,
    });

    const text = response.text || "";
    return text.split(',').map(s => s.trim()).filter(s => s.length > 0);
  } catch (error) {
    console.error("Gemini API error:", error);
    return ["Aesthetic", "Minimalism", "Light", "Shadow", "Texture"];
  }
};
