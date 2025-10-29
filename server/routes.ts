import type { Express, Request, Response, NextFunction } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import {
  generateAIResponse,
  generateImagePrompt,
  summarizeText,
  translateText,
  generateCode,
  generateJSON,
  generateNewsArticles,
  generateBlogPost,
  getRecommendations,
} from "./gemini";
import { insertPortfolioSchema, insertBlogSchema } from "@shared/schema";
import type { ChatMessage } from "@shared/schema";
import crypto from "crypto";

// Simple in-memory session store for MVP
const activeSessions = new Set<string>();

export async function registerRoutes(app: Express): Promise<Server> {
  // Auth middleware - verifies session token
  const requireAuth = (req: Request, res: Response, next: NextFunction) => {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ error: 'Unauthorized' });
    }
    
    const token = authHeader.substring(7); // Remove "Bearer " prefix
    if (!activeSessions.has(token)) {
      return res.status(401).json({ error: 'Invalid or expired session' });
    }
    
    next();
  };

  // Portfolio routes
  app.get("/api/portfolio", async (req, res) => {
    try {
      const items = await storage.getAllPortfolio();
      res.json(items);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch portfolio" });
    }
  });

  app.get("/api/portfolio/:id", async (req, res) => {
    try {
      const item = await storage.getPortfolioById(req.params.id);
      if (!item) {
        return res.status(404).json({ error: "Portfolio item not found" });
      }
      res.json(item);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch portfolio item" });
    }
  });

  app.post("/api/portfolio", requireAuth, async (req, res) => {
    try {
      const validated = insertPortfolioSchema.parse(req.body);
      const newItem = await storage.createPortfolio(validated);
      res.status(201).json(newItem);
    } catch (error) {
      res.status(400).json({ error: "Invalid portfolio data" });
    }
  });

  app.put("/api/portfolio/:id", requireAuth, async (req, res) => {
    try {
      const validated = insertPortfolioSchema.partial().parse(req.body);
      const updated = await storage.updatePortfolio(req.params.id, validated);
      if (!updated) {
        return res.status(404).json({ error: "Portfolio item not found" });
      }
      res.json(updated);
    } catch (error) {
      res.status(400).json({ error: "Invalid portfolio data" });
    }
  });

  app.delete("/api/portfolio/:id", requireAuth, async (req, res) => {
    try {
      const deleted = await storage.deletePortfolio(req.params.id);
      if (!deleted) {
        return res.status(404).json({ error: "Portfolio item not found" });
      }
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: "Failed to delete portfolio item" });
    }
  });

  // Blog routes
  app.get("/api/blog", async (req, res) => {
    try {
      const posts = await storage.getAllBlog();
      res.json(posts);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch blog posts" });
    }
  });

  app.get("/api/blog/:id", async (req, res) => {
    try {
      const post = await storage.getBlogById(req.params.id);
      if (!post) {
        return res.status(404).json({ error: "Blog post not found" });
      }
      res.json(post);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch blog post" });
    }
  });

  app.post("/api/blog", requireAuth, async (req, res) => {
    try {
      const validated = insertBlogSchema.parse(req.body);
      const newPost = await storage.createBlog(validated);
      res.status(201).json(newPost);
    } catch (error) {
      res.status(400).json({ error: "Invalid blog data" });
    }
  });

  app.put("/api/blog/:id", requireAuth, async (req, res) => {
    try {
      const validated = insertBlogSchema.partial().parse(req.body);
      const updated = await storage.updateBlog(req.params.id, validated);
      if (!updated) {
        return res.status(404).json({ error: "Blog post not found" });
      }
      res.json(updated);
    } catch (error) {
      res.status(400).json({ error: "Invalid blog data" });
    }
  });

  app.delete("/api/blog/:id", requireAuth, async (req, res) => {
    try {
      const deleted = await storage.deleteBlog(req.params.id);
      if (!deleted) {
        return res.status(404).json({ error: "Blog post not found" });
      }
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: "Failed to delete blog post" });
    }
  });

  // Admin authentication
  app.post("/api/admin/login", async (req, res) => {
    try {
      const { username, password } = req.body;
      const user = await storage.getAdminUserByUsername(username);
      
      if (!user || user.password !== password) {
        return res.status(401).json({ error: "Invalid credentials" });
      }

      // Generate session token
      const token = crypto.randomBytes(32).toString('hex');
      activeSessions.add(token);

      // Return user info with token
      res.json({
        userId: user.id,
        username: user.username,
        role: user.role,
        token,
      });
    } catch (error) {
      res.status(500).json({ error: "Login failed" });
    }
  });

  app.post("/api/admin/logout", requireAuth, async (req, res) => {
    try {
      const authHeader = req.headers.authorization;
      if (authHeader) {
        const token = authHeader.substring(7);
        activeSessions.delete(token);
      }
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: "Logout failed" });
    }
  });

  // AI Chat endpoint
  app.post("/api/ai/chat", async (req, res) => {
    try {
      const { message } = req.body;
      if (!message) {
        return res.status(400).json({ error: "Message is required" });
      }

      const response = await generateAIResponse(message);
      res.json({ response });
    } catch (error) {
      res.status(500).json({ error: "AI chat failed" });
    }
  });

  // AI Image Generation
  app.post("/api/ai/image", async (req, res) => {
    try {
      const { prompt } = req.body;
      if (!prompt) {
        return res.status(400).json({ error: "Prompt is required" });
      }

      const imagePrompt = await generateImagePrompt(prompt);
      // For now, return a placeholder image URL
      res.json({ 
        imageUrl: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&h=400&fit=crop',
        prompt: imagePrompt 
      });
    } catch (error) {
      res.status(500).json({ error: "Image generation failed" });
    }
  });

  // AI Text Summarization
  app.post("/api/ai/summarize", async (req, res) => {
    try {
      const { text } = req.body;
      if (!text) {
        return res.status(400).json({ error: "Text is required" });
      }

      const summary = await summarizeText(text);
      res.json({ summary });
    } catch (error) {
      res.status(500).json({ error: "Summarization failed" });
    }
  });

  // AI Translation
  app.post("/api/ai/translate", async (req, res) => {
    try {
      const { text, targetLang } = req.body;
      if (!text || !targetLang) {
        return res.status(400).json({ error: "Text and target language are required" });
      }

      const translation = await translateText(text, targetLang);
      res.json({ translation });
    } catch (error) {
      res.status(500).json({ error: "Translation failed" });
    }
  });

  // AI Code Generation
  app.post("/api/ai/code", async (req, res) => {
    try {
      const { task, language } = req.body;
      if (!task || !language) {
        return res.status(400).json({ error: "Task and language are required" });
      }

      const code = await generateCode(task, language);
      res.json({ code });
    } catch (error) {
      res.status(500).json({ error: "Code generation failed" });
    }
  });

  // AI JSON Generation
  app.post("/api/ai/json", async (req, res) => {
    try {
      const { description } = req.body;
      if (!description) {
        return res.status(400).json({ error: "Description is required" });
      }

      const json = await generateJSON(description);
      res.json({ json });
    } catch (error) {
      res.status(500).json({ error: "JSON generation failed" });
    }
  });

  // AI News Generation
  app.get("/api/ai/news", async (req, res) => {
    try {
      const news = await generateNewsArticles();
      res.json(news);
    } catch (error) {
      res.status(500).json({ error: "News generation failed" });
    }
  });

  // AI Blog Post Generation
  app.post("/api/ai/blog-generate", async (req, res) => {
    try {
      const { topic } = req.body;
      if (!topic) {
        return res.status(400).json({ error: "Topic is required" });
      }

      const blogPost = await generateBlogPost(topic);
      res.json(blogPost);
    } catch (error) {
      res.status(500).json({ error: "Blog generation failed" });
    }
  });

  // AI Recommendations
  app.post("/api/ai/recommendations", async (req, res) => {
    try {
      const { userInput } = req.body;
      if (!userInput) {
        return res.status(400).json({ error: "User input is required" });
      }

      const portfolio = await storage.getAllPortfolio();
      const blog = await storage.getAllBlog();
      
      const recommendations = await getRecommendations(userInput, portfolio, blog);
      res.json(recommendations);
    } catch (error) {
      res.status(500).json({ error: "Recommendations failed" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
