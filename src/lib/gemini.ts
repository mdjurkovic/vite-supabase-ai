import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_API_KEY);

export async function getPackingList(destination: string) {
  const model = genAI.getGenerativeModel({
    model: "gemini-2.5-flash-lite",
    generationConfig: { responseMimeType: "application/json" }
  });

  const prompt = `Provide a packing list for ${destination}. Based on the destination, suggest essential items that travelers should pack, as well as optional items that could enhance their trip. Have in mind the climate, current weather situation, activities, and cultural norms of the destination. Return JSON with: {
    "essentials": [{ "name": "string", "category": "string", "reason": "short explanation" }],
    "optionals": [...]
  }. Then group items into categories (e.g., clothing, toiletries, gadgets) and keep items from the same category together. Keep item names simple, without any additional example text. Provide a brief explanation for why each item is recommended.`;

  const result = await model.generateContent(prompt);
  const response = await result.response;
  console.log("Raw response:", JSON.parse(response.text()));
  return JSON.parse(response.text());
}
