import { useEffect, useState } from 'react';
import { useLocation } from 'wouter';
import { Plus, Edit, Trash2, ArrowLeft, Save, X, Loader2 } from 'lucide-react';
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
import type { PortfolioItem } from '@shared/schema';

export default function PortfolioManager() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [portfolioItems, setPortfolioItems] = useState<PortfolioItem[]>([]);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<PortfolioItem | null>(null);
  const [isDeleting, setIsDeleting] = useState<string | null>(null);

  // Form state
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    imageUrl: '',
    tags: '',
    features: '',
    demoUrl: '',
  });

  useEffect(() => {
    // Check session
    const sessionData = sessionStorage.getItem('adminSession');
    if (!sessionData) {
      setLocation('/admin');
      return;
    }

    // Load portfolio items from API
    const fetchPortfolio = async () => {
      try {
        const response = await fetch('/api/portfolio');
        if (response.ok) {
          const data = await response.json();
          setPortfolioItems(data);
        }
      } catch (error) {
        console.error('Failed to fetch portfolio:', error);
      }
    };
    
    fetchPortfolio();
  }, [setLocation]);

  const handleOpenForm = (item?: PortfolioItem) => {
    if (item) {
      setEditingItem(item);
      setFormData({
        title: item.title,
        description: item.description,
        imageUrl: item.imageUrl,
        tags: item.tags.join(', '),
        features: item.features?.join('\n') || '',
        demoUrl: item.demoUrl || '',
      });
    } else {
      setEditingItem(null);
      setFormData({
        title: '',
        description: '',
        imageUrl: '',
        tags: '',
        features: '',
        demoUrl: '',
      });
    }
    setIsFormOpen(true);
  };

  const handleSave = async () => {
    if (!formData.title || !formData.description || !formData.imageUrl || !formData.tags) {
      toast({
        title: 'Xato!',
        description: 'Barcha majburiy maydonlarni to\'ldiring',
        variant: 'destructive',
      });
      return;
    }

    const itemData = {
      title: formData.title,
      description: formData.description,
      imageUrl: formData.imageUrl,
      tags: formData.tags.split(',').map(t => t.trim()).filter(Boolean),
      features: formData.features ? formData.features.split('\n').filter(Boolean) : undefined,
      demoUrl: formData.demoUrl || undefined,
    };

    const session = JSON.parse(sessionStorage.getItem('adminSession') || '{}');
    const headers = {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${session.token || ''}`,
    };

    try {
      if (editingItem) {
        const response = await fetch(`/api/portfolio/${editingItem.id}`, {
          method: 'PUT',
          headers,
          body: JSON.stringify(itemData),
        });
        if (response.ok) {
          const updated = await response.json();
          setPortfolioItems(items => items.map(item => item.id === editingItem.id ? updated : item));
          toast({ title: 'Yangilandi!', description: 'Portfolio yangilandi' });
        }
      } else {
        const response = await fetch('/api/portfolio', {
          method: 'POST',
          headers,
          body: JSON.stringify(itemData),
        });
        if (response.ok) {
          const newItem = await response.json();
          setPortfolioItems(items => [...items, newItem]);
          toast({ title: 'Qo\'shildi!', description: 'Yangi loyiha qo\'shildi' });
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
      const response = await fetch(`/api/portfolio/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${session.token || ''}` },
      });
      if (response.ok) {
        setPortfolioItems(items => items.filter(item => item.id !== id));
        toast({ title: 'O\'chirildi!', description: 'Loyiha o\'chirildi' });
      }
    } catch (error) {
      console.error('Delete error:', error);
      toast({ title: 'Xatolik!', description: 'O\'chirishda xatolik', variant: 'destructive' });
    }
    setIsDeleting(null);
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
              <h1 className="text-xl font-bold">Portfolio Boshqaruvi</h1>
            </div>
            <Button onClick={() => handleOpenForm()} data-testid="button-add-portfolio">
              <Plus className="w-4 h-4 mr-2" />
              Yangi qo'shish
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {portfolioItems.map((item) => (
            <Card key={item.id} className="border-border" data-testid={`card-portfolio-${item.id}`}>
              <div className="aspect-video overflow-hidden rounded-t-md">
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <CardHeader>
                <CardTitle className="text-lg">{item.title}</CardTitle>
                <CardDescription className="line-clamp-2">{item.description}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex flex-wrap gap-2">
                  {item.tags.map((tag, idx) => (
                    <Badge key={idx} variant="secondary" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1"
                    onClick={() => handleOpenForm(item)}
                    data-testid={`button-edit-${item.id}`}
                  >
                    <Edit className="w-4 h-4 mr-2" />
                    Tahrirlash
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1"
                    onClick={() => setIsDeleting(item.id)}
                    data-testid={`button-delete-${item.id}`}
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
              {editingItem ? 'Portfolio tahrirlash' : 'Yangi portfolio qo\'shish'}
            </DialogTitle>
            <DialogDescription>
              Portfolio loyihasi ma'lumotlarini kiriting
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
                placeholder="Loyiha nomi"
                data-testid="input-title"
              />
            </div>

            <div>
              <label className="text-sm font-medium mb-2 block">
                Tavsif <span className="text-destructive">*</span>
              </label>
              <Textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Loyiha haqida qisqacha"
                rows={3}
                data-testid="input-description"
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
                Taglar (vergul bilan ajratilgan) <span className="text-destructive">*</span>
              </label>
              <Input
                value={formData.tags}
                onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
                placeholder="AI, Web, Chatbot"
                data-testid="input-tags"
              />
            </div>

            <div>
              <label className="text-sm font-medium mb-2 block">
                Xususiyatlar (har bir qatorda bitta)
              </label>
              <Textarea
                value={formData.features}
                onChange={(e) => setFormData({ ...formData, features: e.target.value })}
                placeholder="Xususiyat 1&#10;Xususiyat 2&#10;Xususiyat 3"
                rows={4}
                data-testid="input-features"
              />
            </div>

            <div>
              <label className="text-sm font-medium mb-2 block">
                Demo URL
              </label>
              <Input
                value={formData.demoUrl}
                onChange={(e) => setFormData({ ...formData, demoUrl: e.target.value })}
                placeholder="https://demo.example.com"
                data-testid="input-demo-url"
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
            <DialogTitle>Loyihani o'chirish</DialogTitle>
            <DialogDescription>
              Haqiqatan ham bu loyihani o'chirmoqchimisiz? Bu amalni qaytarib bo'lmaydi.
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
