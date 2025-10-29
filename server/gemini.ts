import { GoogleGenAI } from "@google/genai";
import type { ChatMessage, PortfolioItem, BlogPost, NewsArticle, AIRecommendation } from "@shared/schema";

// DON'T DELETE THIS COMMENT
// Follow these instructions when using this blueprint:
// - Note that the newest Gemini model series is "gemini-2.5-flash" or gemini-2.5-pro"
//   - do not change this unless explicitly requested by the user

// This API key is from Gemini Developer API Key, not vertex AI API Key
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

// 1. Generate AI Response for Chat
export async function generateAIResponse(prompt: string): Promise<string> {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: [{ role: "user", parts: [{ text: prompt }] }],
    });

    const text = response.response?.text();
    return text || "Javob olinmadi";
  } catch (error) {
    console.error("Gemini AI chat error:", error);
    throw error;
  }
}

// 2. Generate Image Prompt (for image generation placeholder)
export async function generateImagePrompt(description: string): Promise<string> {
  try {
    const prompt = `Generate a detailed image description based on this: ${description}. Provide a professional, creative description suitable for image generation.`;
    
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: [{ role: "user", parts: [{ text: prompt }] }],
    });

    const text = response.response?.text();
    return text || "Image description could not be generated";
  } catch (error) {
    console.error("Gemini AI image prompt error:", error);
    throw error;
  }
}

// 3. Summarize Text
export async function summarizeText(text: string): Promise<string> {
  try {
    const prompt = `Please summarize the following text concisely in Uzbek language, maintaining key points:\n\n${text}`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: [{ role: "user", parts: [{ text: prompt }] }],
    });

    const responseText = response.response?.text();
    return responseText || "Xulosalash amalga oshmadi";
  } catch (error) {
    console.error("Gemini AI summarization error:", error);
    throw error;
  }
}

// 4. Translate Text
export async function translateText(text: string, targetLang: string): Promise<string> {
  try {
    const languageMap: { [key: string]: string } = {
      'en': 'English',
      'ru': 'Russian',
      'uz': 'Uzbek',
      'tr': 'Turkish',
      'ar': 'Arabic',
    };

    const targetLanguage = languageMap[targetLang] || 'English';
    const prompt = `Translate the following text to ${targetLanguage}:\n\n${text}`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: [{ role: "user", parts: [{ text: prompt }] }],
    });

    const responseText = response.response?.text();
    return responseText || "Tarjima amalga oshmadi";
  } catch (error) {
    console.error("Gemini AI translation error:", error);
    throw error;
  }
}

// 5. Generate Code
export async function generateCode(task: string, language: string): Promise<string> {
  try {
    const prompt = `Generate ${language} code for the following task. Only provide the code without explanation:\n\n${task}`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-pro",
      contents: [{ role: "user", parts: [{ text: prompt }] }],
    });

    const responseText = response.response?.text();
    return responseText || "// Kod yaratilmadi";
  } catch (error) {
    console.error("Gemini AI code generation error:", error);
    throw error;
  }
}

// 6. Generate JSON
export async function generateJSON(description: string): Promise<string> {
  try {
    const systemPrompt = `You are a JSON generator. Based on the description provided, create a valid JSON structure. Only output the JSON, nothing else.`;
    
    const response = await ai.models.generateContent({
      model: "gemini-2.5-pro",
      config: {
        systemInstruction: systemPrompt,
        responseMimeType: "application/json",
      },
      contents: [{ role: "user", parts: [{ text: `Create a JSON structure for: ${description}` }] }],
    });

    const responseText = response.response?.text();
    return responseText || '{"error": "JSON yaratilmadi"}';
  } catch (error) {
    console.error("Gemini AI JSON generation error:", error);
    throw error;
  }
}

// 7. Generate News Articles
export async function generateNewsArticles(): Promise<NewsArticle[]> {
  try {
    const prompt = `Generate 3 recent AI and technology news articles in Uzbek language. 
    For each article provide: title, summary (2-3 sentences), source name, and a realistic URL.
    Format as JSON array with objects having: id, title, summary, source, url, publishedAt (current date).`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-pro",
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: "array",
          items: {
            type: "object",
            properties: {
              id: { type: "string" },
              title: { type: "string" },
              summary: { type: "string" },
              source: { type: "string" },
              url: { type: "string" },
              publishedAt: { type: "string" },
            },
            required: ["id", "title", "summary", "source", "url", "publishedAt"],
          },
        },
      },
      contents: [{ role: "user", parts: [{ text: prompt }] }],
    });

    const responseText = response.response?.text();
    const newsData = JSON.parse(responseText || "[]");
    return newsData;
  } catch (error) {
    console.error("Gemini AI news generation error:", error);
    return [];
  }
}

// 8. Generate Blog Post
export async function generateBlogPost(topic: string): Promise<Partial<BlogPost>> {
  try {
    const prompt = `Create a blog post in Uzbek language about: ${topic}.
    Include:
    - A compelling title
    - A 2-3 sentence excerpt
    - Full HTML content (with h2, h3, p, ul, li tags) about 500-800 words
    - Suggest 3-5 relevant tags
    
    Format as JSON with: title, excerpt, content, tags (array)`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-pro",
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: "object",
          properties: {
            title: { type: "string" },
            excerpt: { type: "string" },
            content: { type: "string" },
            tags: {
              type: "array",
              items: { type: "string" },
            },
          },
          required: ["title", "excerpt", "content", "tags"],
        },
      },
      contents: [{ role: "user", parts: [{ text: prompt }] }],
    });

    const responseText = response.response?.text();
    const blogData = JSON.parse(responseText || "{}");
    return blogData;
  } catch (error) {
    console.error("Gemini AI blog generation error:", error);
    return {
      title: "Xatolik",
      excerpt: "Blog yaratishda xatolik yuz berdi",
      content: "<p>Xatolik yuz berdi</p>",
      tags: [],
    };
  }
}

// 9. Get Recommendations
export async function getRecommendations(
  userInput: string,
  portfolio: PortfolioItem[],
  blog: BlogPost[]
): Promise<AIRecommendation[]> {
  try {
    const portfolioTitles = portfolio.map(p => p.title).join(", ");
    const blogTitles = blog.map(b => b.title).join(", ");

    const prompt = `Based on user interest: "${userInput}"
    
    Available portfolio projects: ${portfolioTitles}
    Available blog posts: ${blogTitles}
    
    Recommend 2-3 relevant items (portfolio or blog) that match the user's interest.
    For each recommendation, provide: type (portfolio or blog), title (exact match from available items), and reason (in Uzbek, 1 sentence).
    
    Format as JSON array`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-pro",
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: "array",
          items: {
            type: "object",
            properties: {
              type: { type: "string" },
              title: { type: "string" },
              reason: { type: "string" },
            },
            required: ["type", "title", "reason"],
          },
        },
      },
      contents: [{ role: "user", parts: [{ text: prompt }] }],
    });

    const responseText = response.response?.text();
    const recommendations = JSON.parse(responseText || "[]");
    
    // Match recommendations with actual items
    const result: AIRecommendation[] = recommendations.map((rec: any) => {
      if (rec.type === 'portfolio') {
        const item = portfolio.find(p => p.title === rec.title);
        if (item) {
          return { type: 'portfolio', item, reason: rec.reason };
        }
      } else if (rec.type === 'blog') {
        const item = blog.find(b => b.title === rec.title);
        if (item) {
          return { type: 'blog', item, reason: rec.reason };
        }
      }
      return null;
    }).filter((rec): rec is AIRecommendation => rec !== null);

    return result;
  } catch (error) {
    console.error("Gemini AI recommendations error:", error);
    return [];
  }
}
