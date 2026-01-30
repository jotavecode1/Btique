
import { GoogleGenAI, Type } from "@google/genai";
import { Product } from "../types";

export const generateProductDescription = async (productName: string, category: string, features: string[]) => {
  // Fix: Create a new GoogleGenAI instance right before the API call to ensure the latest API key is used
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const prompt = `Write a catchy, short, and persuasive product description for a local clothing boutique. 
  Product: ${productName}
  Category: ${category}
  Key Features: ${features.join(', ')}
  Tone: Friendly, trendy, local feel. Keep it under 60 words.`;

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: prompt,
  });

  // Fix: Access text property directly
  return response.text;
};

export const suggestOutfit = async (inventory: Product[], userQuery: string) => {
  // Fix: Create a new GoogleGenAI instance right before the API call to ensure the latest API key is used
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const inventoryContext = inventory.map(p => `${p.name} (${p.category})`).join(', ');
  
  const prompt = `You are a professional personal stylist for a local boutique. 
  The store has the following inventory: ${inventoryContext}.
  A customer says: "${userQuery}"
  Suggest a complete outfit using the available inventory. Explain why it works.
  Format as JSON: { "suggestion": string, "items": string[] }`;

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: prompt,
    config: {
      responseMimeType: 'application/json',
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          suggestion: { type: Type.STRING },
          items: { 
            type: Type.ARRAY,
            items: { type: Type.STRING }
          }
        },
        required: ['suggestion', 'items']
      }
    }
  });

  // Fix: Access text property directly and trim for JSON parsing
  return JSON.parse(response.text?.trim() || '{}');
};

export const generateMarketingPost = async (topic: string, boutiqueName: string) => {
  // Fix: Create a new GoogleGenAI instance right before the API call to ensure the latest API key is used
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const prompt = `Create a social media caption (Instagram/WhatsApp) for "${boutiqueName}".
  Event/Promotion: ${topic}
  Include emojis and a call to action to visit the store in town. 
  Language: Portuguese (BR).`;

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: prompt,
  });

  // Fix: Access text property directly
  return response.text;
};
