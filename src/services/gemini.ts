import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export interface FailureCase {
  id: string;
  title: string;
  date: string;
  summary: string;
  keyInsight: string;
  relevancyScore: number;
  severity: "Low" | "Medium" | "High" | "Critical";
  detailedAnalysis: string;
}

export async function analyzeFailures(topic: string): Promise<FailureCase[]> {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Analyze the topic "${topic}" and identify top 5 notable failure scenarios, controversies, or critical challenges related to it. Focus on specific events, product launches, or strategic blunders.
      
      For each case, provide:
      1. Title: A concise name for the failure event.
      2. Date: Approximate date or year.
      3. Summary: A brief 1-2 sentence overview.
      4. Key Insight: The core lesson or "post-mortem" takeaway.
      5. Relevancy Score: A number from 1-100 indicating how critical this lesson is for someone studying the topic today.
      6. Severity: One of "Low", "Medium", "High", "Critical".
      7. Detailed Analysis: A longer markdown-formatted explanation (2-3 paragraphs) covering the background, the failure point, and the aftermath.

      Return the result as a JSON array.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              date: { type: Type.STRING },
              summary: { type: Type.STRING },
              keyInsight: { type: Type.STRING },
              relevancyScore: { type: Type.NUMBER },
              severity: { type: Type.STRING, enum: ["Low", "Medium", "High", "Critical"] },
              detailedAnalysis: { type: Type.STRING },
            },
            required: ["title", "date", "summary", "keyInsight", "relevancyScore", "severity", "detailedAnalysis"],
          },
        },
      },
    });

    const text = response.text;
    if (!text) return [];
    
    const data = JSON.parse(text);
    return data.map((item: any) => ({
      ...item,
      // Generate a stable ID based on the title (slugified)
      id: item.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)+/g, ''),
    }));
  } catch (error) {
    console.error("Error analyzing failures:", error);
    throw error;
  }
}
