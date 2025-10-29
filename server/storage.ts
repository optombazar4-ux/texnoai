import { randomUUID } from "crypto";
import type { PortfolioItem, BlogPost, AdminUser } from "@shared/schema";

export interface IStorage {
  // Portfolio methods
  getAllPortfolio(): Promise<PortfolioItem[]>;
  getPortfolioById(id: string): Promise<PortfolioItem | undefined>;
  createPortfolio(item: Omit<PortfolioItem, 'id'>): Promise<PortfolioItem>;
  updatePortfolio(id: string, item: Partial<PortfolioItem>): Promise<PortfolioItem | undefined>;
  deletePortfolio(id: string): Promise<boolean>;

  // Blog methods
  getAllBlog(): Promise<BlogPost[]>;
  getBlogById(id: string): Promise<BlogPost | undefined>;
  createBlog(post: Omit<BlogPost, 'id' | 'date'>): Promise<BlogPost>;
  updateBlog(id: string, post: Partial<BlogPost>): Promise<BlogPost | undefined>;
  deleteBlog(id: string): Promise<boolean>;

  // Admin user methods
  getAdminUserByUsername(username: string): Promise<AdminUser | undefined>;
}

export class MemStorage implements IStorage {
  private portfolio: Map<string, PortfolioItem>;
  private blog: Map<string, BlogPost>;
  private adminUsers: Map<string, AdminUser>;

  constructor() {
    this.portfolio = new Map();
    this.blog = new Map();
    this.adminUsers = new Map();

    // Initialize with demo data
    this.initializeDemoData();
  }

  private initializeDemoData() {
    // Admin users
    const admin: AdminUser = {
      id: '1',
      username: 'admin',
      password: 'admin123', // In real app, this would be hashed
      role: 'admin',
    };
    const editor: AdminUser = {
      id: '2',
      username: 'editor',
      password: 'editor123',
      role: 'editor',
    };
    this.adminUsers.set('admin', admin);
    this.adminUsers.set('editor', editor);

    // Portfolio items
    const portfolioItems: PortfolioItem[] = [
      {
        id: '1',
        title: 'AI Chatbot System',
        description: 'Telegram va web uchun intelligent chatbot tizimi. Google Gemini AI integratsiyasi bilan.',
        imageUrl: 'https://images.unsplash.com/photo-1531746790731-6c087fecd65a?w=800&h=600&fit=crop',
        tags: ['AI', 'Chatbot', 'Telegram', 'Web'],
        features: [
          'Google Gemini AI integratsiyasi',
          'Telegram va Web platformalari',
          'Ko\'p tillarni qo\'llab-quvvatlash',
          '24/7 avtomatik javob berish',
        ],
        demoUrl: 'https://demo.texnoai.uz',
      },
      {
        id: '2',
        title: 'E-commerce Platform',
        description: 'To\'liq funksional online magazin. Mahsulot boshqaruvi, to\'lov tizimi va admin panel.',
        imageUrl: 'https://images.unsplash.com/photo-1557821552-17105176677c?w=800&h=600&fit=crop',
        tags: ['E-commerce', 'Web', 'Payment'],
      },
      {
        id: '3',
        title: 'Corporate Website',
        description: 'Zamonaviy korporativ web-sayt. SEO optimizatsiya va CMS integratsiyasi bilan.',
        imageUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop',
        tags: ['Corporate', 'Web', 'SEO', 'CMS'],
      },
    ];
    portfolioItems.forEach(item => this.portfolio.set(item.id, item));

    // Blog posts
    const blogPosts: BlogPost[] = [
      {
        id: '1',
        title: 'Sun\'iy Intellekt Biznesni Qanday O\'zgartirmoqda?',
        excerpt: 'AI texnologiyalari biznes jarayonlarini avtomatlashtirib, samaradorlikni oshirmoqda. Gemini AI va boshqa zamonaviy vositalar haqida.',
        content: '<h2>Sun\'iy Intellekt - Biznes Kelajagi</h2><p>Sun\'iy intellekt texnologiyalari bugungi kunda biznes dunyosida inqilob qilmoqda...</p>',
        imageUrl: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=600&fit=crop',
        date: '2024-01-15',
        readTime: '5 daqiqa',
        tags: ['AI', 'Biznes', 'Gemini'],
      },
      {
        id: '2',
        title: 'Telegram Botlar: Biznes uchun Imkoniyatlar',
        excerpt: 'Telegram botlar yordamida mijozlar bilan muloqotni avtomatlashtirish va savdo hajmini oshirish mumkin.',
        imageUrl: 'https://images.unsplash.com/photo-1611606063065-ee7946f0787a?w=800&h=600&fit=crop',
        date: '2024-01-10',
        readTime: '4 daqiqa',
        content: '<h2>Telegram Botlar</h2><p>Telegram botlar biznes uchun ajoyib vosita...</p>',
        tags: ['Telegram', 'Bot', 'Biznes'],
      },
      {
        id: '3',
        title: 'Veb-sayt Yaratishda Eng Yaxshi Amaliyotlar',
        excerpt: 'Zamonaviy web-sayt yaratishda e\'tibor berish kerak bo\'lgan eng muhim jihatlar va texnologiyalar.',
        imageUrl: 'https://images.unsplash.com/photo-1547658719-da2b51169166?w=800&h=600&fit=crop',
        date: '2024-01-05',
        readTime: '6 daqiqa',
        content: '<h2>Web Development</h2><p>Zamonaviy web-sayt yaratish...</p>',
        tags: ['Web', 'Development', 'Best Practices'],
      },
    ];
    blogPosts.forEach(post => this.blog.set(post.id, post));
  }

  // Portfolio methods
  async getAllPortfolio(): Promise<PortfolioItem[]> {
    return Array.from(this.portfolio.values());
  }

  async getPortfolioById(id: string): Promise<PortfolioItem | undefined> {
    return this.portfolio.get(id);
  }

  async createPortfolio(item: Omit<PortfolioItem, 'id'>): Promise<PortfolioItem> {
    const id = randomUUID();
    const newItem: PortfolioItem = { ...item, id };
    this.portfolio.set(id, newItem);
    return newItem;
  }

  async updatePortfolio(id: string, item: Partial<PortfolioItem>): Promise<PortfolioItem | undefined> {
    const existing = this.portfolio.get(id);
    if (!existing) return undefined;
    
    const updated = { ...existing, ...item, id }; // Preserve ID
    this.portfolio.set(id, updated);
    return updated;
  }

  async deletePortfolio(id: string): Promise<boolean> {
    return this.portfolio.delete(id);
  }

  // Blog methods
  async getAllBlog(): Promise<BlogPost[]> {
    return Array.from(this.blog.values());
  }

  async getBlogById(id: string): Promise<BlogPost | undefined> {
    return this.blog.get(id);
  }

  async createBlog(post: Omit<BlogPost, 'id' | 'date'>): Promise<BlogPost> {
    const id = randomUUID();
    const date = new Date().toISOString().split('T')[0];
    const readTime = `${Math.ceil((post.content?.split(' ').length || 0) / 200)} daqiqa`;
    const newPost: BlogPost = { ...post, id, date, readTime };
    this.blog.set(id, newPost);
    return newPost;
  }

  async updateBlog(id: string, post: Partial<BlogPost>): Promise<BlogPost | undefined> {
    const existing = this.blog.get(id);
    if (!existing) return undefined;
    
    const updated = { ...existing, ...post, id }; // Preserve ID
    this.blog.set(id, updated);
    return updated;
  }

  async deleteBlog(id: string): Promise<boolean> {
    return this.blog.delete(id);
  }

  // Admin user methods
  async getAdminUserByUsername(username: string): Promise<AdminUser | undefined> {
    return this.adminUsers.get(username);
  }
}

export const storage = new MemStorage();
