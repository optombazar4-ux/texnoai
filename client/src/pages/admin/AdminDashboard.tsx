import { useEffect, useState } from 'react';
import { useLocation, Link } from 'wouter';
import { LayoutDashboard, FileText, Briefcase, LogOut, User } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import type { AdminSession } from '@shared/schema';

export default function AdminDashboard() {
  const [, setLocation] = useLocation();
  const [session, setSession] = useState<AdminSession | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    const sessionData = sessionStorage.getItem('adminSession');
    if (!sessionData) {
      setLocation('/admin');
      return;
    }

    const parsedSession: AdminSession = JSON.parse(sessionData);
    
    // Check if session expired
    if (Date.now() > parsedSession.expiresAt) {
      sessionStorage.removeItem('adminSession');
      toast({
        title: 'Sessiya tugadi',
        description: 'Iltimos qayta kiring',
        variant: 'destructive',
      });
      setLocation('/admin');
      return;
    }

    setSession(parsedSession);
  }, [setLocation, toast]);

  const handleLogout = () => {
    sessionStorage.removeItem('adminSession');
    toast({
      title: 'Tizimdan chiqdingiz',
      description: 'Xayr!',
    });
    setLocation('/admin');
  };

  if (!session) {
    return null;
  }

  const stats = [
    {
      title: 'Portfolio',
      value: '3',
      description: 'Jami loyihalar',
      icon: Briefcase,
      link: '/admin/portfolio',
    },
    {
      title: 'Blog',
      value: '3',
      description: 'Jami maqolalar',
      icon: FileText,
      link: '/admin/blog',
    },
    {
      title: 'Foydalanuvchilar',
      value: '2',
      description: 'Admin foydalanuvchilar',
      icon: User,
      link: '#',
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <LayoutDashboard className="w-6 h-6 text-brand-primary" />
              <h1 className="text-xl font-bold">Admin Panel</h1>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="text-sm font-medium" data-testid="text-username">{session.username}</p>
                <p className="text-xs text-muted-foreground capitalize" data-testid="text-role">{session.role}</p>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={handleLogout}
                data-testid="button-logout"
              >
                <LogOut className="w-4 h-4 mr-2" />
                Chiqish
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8">
            <h2 className="text-3xl font-bold mb-2">Boshqaruv paneli</h2>
            <p className="text-muted-foreground">
              Tizim statistikasi va boshqaruv vositalari
            </p>
          </div>

          {/* Stats Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {stats.map((stat, index) => (
              <Card key={index} className="hover-elevate transition-all border-border" data-testid={`card-stat-${index}`}>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">
                    {stat.title}
                  </CardTitle>
                  <stat.icon className="w-5 h-5 text-brand-primary" />
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold mb-1" data-testid={`text-stat-value-${index}`}>{stat.value}</div>
                  <CardDescription>{stat.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Quick Actions */}
          <div>
            <h3 className="text-2xl font-semibold mb-4">Tez havolalar</h3>
            <div className="grid sm:grid-cols-2 gap-4">
              <Link href="/admin/portfolio">
                <Card className="hover-elevate active-elevate-2 transition-all cursor-pointer border-border" data-testid="link-portfolio-manager">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Briefcase className="w-5 h-5 text-brand-primary" />
                      Portfolio Boshqaruvi
                    </CardTitle>
                    <CardDescription>
                      Loyihalarni qo'shish, tahrirlash va o'chirish
                    </CardDescription>
                  </CardHeader>
                </Card>
              </Link>

              <Link href="/admin/blog">
                <Card className="hover-elevate active-elevate-2 transition-all cursor-pointer border-border" data-testid="link-blog-manager">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <FileText className="w-5 h-5 text-brand-primary" />
                      Blog Boshqaruvi
                    </CardTitle>
                    <CardDescription>
                      Maqolalarni boshqarish va AI yordamida yaratish
                    </CardDescription>
                  </CardHeader>
                </Card>
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
