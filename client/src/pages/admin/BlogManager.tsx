import { useEffect, useState } from 'react';
import { useLocation } from 'wouter';
import { Plus, Edit, Trash2, ArrowLeft, Save, X, Sparkles, Loader2 } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Badge } from '@/components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import type { BlogPost } from '@shared/schema';

export default function BlogManager() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>([]);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingPost, setEditingPost] = useState<BlogPost | null>(null);
  const [isDeleting, setIsDeleting] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  // Form state
  const [formData, setFormData] = useState({
    title: '',
    excerpt: '',
    content: '',
    imageUrl: '',
    tags: '',
  });

  useEffect(() => {
    // Check session
    const sessionData = sessionStorage.getItem('adminSession');
    if (!sessionData) {
      setLocation('/admin');
      return;
    }

    // Load blog posts from API
    const fetchBlog = async () => {
      try {
        const response = await fetch('/api/blog');
        if (response.ok) {
          const data = await response.json();
          setBlogPosts(data);
        }
      } catch (error) {
        console.error('Failed to fetch blog:', error);
      }
    };
    
    fetchBlog();
  }, [setLocation]);

  const handleOpenForm = (post?: BlogPost) => {
    if (post) {
      setEditingPost(post);
      setFormData({
        title: post.title,
        excerpt: post.excerpt,
        content: post.content,
        imageUrl: post.imageUrl,
        tags: post.tags?.join(', ') || '',
      });
    } else {
      setEditingPost(null);
      setFormData({
        title: '',
        excerpt: '',
        content: '',
        imageUrl: '',
        tags: '',
      });
    }
    setIsFormOpen(true);
  };

  const handleGenerateBlog = async () => {
    setIsGenerating(true);
    
    try {
      const response = await fetch('/api/ai/blog-generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic: 'Sun\'iy Intellekt va Texnologiya' }),
      });
      const data = await response.json();
      
      setFormData({
        title: data.title || '',
        excerpt: data.excerpt || '',
        content: data.content || '',
        imageUrl: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=600&fit=crop',
        tags: data.tags?.join(', ') || '',
      });
      
      toast({ title: 'Yaratildi!', description: 'AI blog yaratdi. Tahrirlang va saqlang.' });
    } catch (error) {
      console.error('AI blog generation error:', error);
      toast({ title: 'Xatolik!', description: 'AI blog yaratishda xatolik', variant: 'destructive' });
    }
    setIsGenerating(false);
  };

  const handleSave = async () => {
    if (!formData.title || !formData.excerpt || !formData.content || !formData.imageUrl) {
      toast({
        title: 'Xato!',
        description: 'Barcha majburiy maydonlarni to\'ldiring',
        variant: 'destructive',
      });
      return;
    }

    const postData = {
      title: formData.title,
      excerpt: formData.excerpt,
      content: formData.content,
      imageUrl: formData.imageUrl,
      tags: formData.tags ? formData.tags.split(',').map(t => t.trim()).filter(Boolean) : undefined,
    };

    const session = JSON.parse(sessionStorage.getItem('adminSession') || '{}');
    const headers = {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${session.token || ''}`,
    };

    try {
      if (editingPost) {
        const response = await fetch(`/api/blog/${editingPost.id}`, {
          method: 'PUT',
          headers,
          body: JSON.stringify(postData),
        });
        if (response.ok) {
          const updated = await response.json();
          setBlogPosts(posts => posts.map(post => post.id === editingPost.id ? updated : post));
          toast({ title: 'Yangilandi!', description: 'Blog yangilandi' });
        }
      } else {
        const response = await fetch('/api/blog', {
          method: 'POST',
          headers,
          body: JSON.stringify(postData),
        });
        if (response.ok) {
          const newPost = await response.json();
          setBlogPosts(posts => [...posts, newPost]);
          toast({ title: 'Qo\'shildi!', description: 'Yangi blog qo\'shildi' });
        }
      }
      setIsFormOpen(false);
    } catch (error) {
      console.error('Save error:', error);
      toast({ title: 'Xatolik!', description: 'Saqlashda xatolik', variant: 'destructive' });
    }
  };

  const handleDelete = async (id: string) => {
    try {
      const session = JSON.parse(sessionStorage.getItem('adminSession') || '{}');
      const response = await fetch(`/api/blog/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${session.token || ''}` },
      });
      if (response.ok) {
        setBlogPosts(posts => posts.filter(post => post.id !== id));
        toast({ title: 'O\'chirildi!', description: 'Blog o\'chirildi' });
      }
    } catch (error) {
      console.error('Delete error:', error);
      toast({ title: 'Xatolik!', description: 'O\'chirishda xatolik', variant: 'destructive' });
    }
    setIsDeleting(null);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('uz-UZ', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setLocation('/admin/dashboard')}
                data-testid="button-back"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Orqaga
              </Button>
              <h1 className="text-xl font-bold">Blog Boshqaruvi</h1>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" onClick={handleGenerateBlog} disabled={isGenerating} data-testid="button-ai-generate">
                {isGenerating ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Yaratilmoqda...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 mr-2" />
                    AI Blog yaratish
                  </>
                )}
              </Button>
              <Button onClick={() => handleOpenForm()} data-testid="button-add-blog">
                <Plus className="w-4 h-4 mr-2" />
                Yangi qo'shish
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {blogPosts.map((post) => (
            <Card key={post.id} className="border-border" data-testid={`card-blog-${post.id}`}>
              <div className="aspect-video overflow-hidden rounded-t-md">
                <img
                  src={post.imageUrl}
                  alt={post.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <CardHeader>
                <div className="text-xs text-muted-foreground mb-2">
                  {formatDate(post.date)} • {post.readTime}
                </div>
                <CardTitle className="text-lg line-clamp-2">{post.title}</CardTitle>
                <CardDescription className="line-clamp-2">{post.excerpt}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {post.tags && post.tags.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {post.tags.map((tag, idx) => (
                      <Badge key={idx} variant="secondary" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                )}
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1"
                    onClick={() => handleOpenForm(post)}
                    data-testid={`button-edit-${post.id}`}
                  >
                    <Edit className="w-4 h-4 mr-2" />
                    Tahrirlash
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1"
                    onClick={() => setIsDeleting(post.id)}
                    data-testid={`button-delete-${post.id}`}
                  >
                    <Trash2 className="w-4 h-4 mr-2" />
                    O'chirish
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>

      {/* Form Dialog */}
      <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {editingPost ? 'Blog tahrirlash' : 'Yangi blog qo\'shish'}
            </DialogTitle>
            <DialogDescription>
              Blog maqolasi ma'lumotlarini kiriting
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4">
            <div>
              <label className="text-sm font-medium mb-2 block">
                Sarlavha <span className="text-destructive">*</span>
              </label>
              <Input
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                placeholder="Maqola sarlavhasi"
                data-testid="input-title"
              />
            </div>

            <div>
              <label className="text-sm font-medium mb-2 block">
                Qisqacha tavsif <span className="text-destructive">*</span>
              </label>
              <Textarea
                value={formData.excerpt}
                onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
                placeholder="Maqola haqida qisqacha"
                rows={3}
                data-testid="input-excerpt"
              />
            </div>

            <div>
              <label className="text-sm font-medium mb-2 block">
                Rasm URL <span className="text-destructive">*</span>
              </label>
              <Input
                value={formData.imageUrl}
                onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                placeholder="https://example.com/image.jpg"
                data-testid="input-image-url"
              />
            </div>

            <div>
              <label className="text-sm font-medium mb-2 block">
                Kontent (HTML) <span className="text-destructive">*</span>
              </label>
              <Textarea
                value={formData.content}
                onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                placeholder="<h2>Sarlavha</h2><p>Matn...</p>"
                rows={10}
                data-testid="input-content"
              />
            </div>

            <div>
              <label className="text-sm font-medium mb-2 block">
                Taglar (vergul bilan ajratilgan)
              </label>
              <Input
                value={formData.tags}
                onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
                placeholder="AI, Texnologiya, Biznes"
                data-testid="input-tags"
              />
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setIsFormOpen(false)} data-testid="button-cancel">
              <X className="w-4 h-4 mr-2" />
              Bekor qilish
            </Button>
            <Button onClick={handleSave} data-testid="button-save">
              <Save className="w-4 h-4 mr-2" />
              Saqlash
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation */}
      <Dialog open={!!isDeleting} onOpenChange={() => setIsDeleting(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Blogni o'chirish</DialogTitle>
            <DialogDescription>
              Haqiqatan ham bu blogni o'chirmoqchimisiz? Bu amalni qaytarib bo'lmaydi.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDeleting(null)} data-testid="button-cancel-delete">
              Bekor qilish
            </Button>
            <Button
              variant="destructive"
              onClick={() => isDeleting && handleDelete(isDeleting)}
              data-testid="button-confirm-delete"
            >
              O'chirish
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
