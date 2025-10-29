import { useState } from 'react';
import { Newspaper, ExternalLink, Loader2 } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

export default function News() {
  const [news, setNews] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [lastFetch, setLastFetch] = useState<number | null>(null);

  const fetchNews = async () => {
    // Check rate limiting (1 hour)
    const now = Date.now();
    if (lastFetch && now - lastFetch < 3600000) {
      const remainingTime = Math.ceil((3600000 - (now - lastFetch)) / 60000);
      alert(`Iltimos ${remainingTime} daqiqadan so'ng qayta urinib ko'ring`);
      return;
    }

    setIsLoading(true);
    
    try {
      const response = await fetch('/api/ai/news');
      const data = await response.json();
      setNews(data || []);
      setLastFetch(now);
    } catch (error) {
      console.error('News fetch error:', error);
    }
    setIsLoading(false);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('uz-UZ', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <section
      className="py-16 sm:py-20 lg:py-24 bg-card/30"
      data-testid="section-news"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12 space-y-4">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-brand-primary/20 to-brand-secondary/20 mx-auto mb-4">
              <Newspaper className="w-8 h-8 text-brand-primary" />
            </div>
            <h2
              className="text-3xl sm:text-4xl md:text-5xl font-bold"
              data-testid="text-news-title"
            >
              Texnologiya Yangiliklari
            </h2>
            <p className="text-lg text-muted-foreground">
              AI va texnologiya sohasidagi eng so'nggi yangiliklar
            </p>
          </div>

          {/* Fetch Button */}
          {news.length === 0 && (
            <div className="text-center">
              <Button
                size="lg"
                onClick={fetchNews}
                disabled={isLoading}
                data-testid="button-fetch-news"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 w-5 h-5 animate-spin" />
                    Yuklanmoqda...
                  </>
                ) : (
                  <>
                    <Newspaper className="mr-2 w-5 h-5" />
                    Bugungi Yangiliklar
                  </>
                )}
              </Button>
            </div>
          )}

          {/* News List */}
          {news.length > 0 && (
            <div className="space-y-4">
              {news.map((article) => (
                <Card
                  key={article.id}
                  className="hover-elevate transition-all border-border"
                  data-testid={`card-news-${article.id}`}
                >
                  <CardHeader>
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <CardTitle className="text-xl mb-2">{article.title}</CardTitle>
                        <CardDescription className="text-base">
                          {article.summary}
                        </CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <Badge variant="secondary">{article.source}</Badge>
                        <span className="text-sm text-muted-foreground">
                          {formatDate(article.publishedAt)}
                        </span>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        asChild
                        data-testid={`button-news-link-${article.id}`}
                      >
                        <a href={article.url} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}

              <div className="text-center pt-4">
                <Button
                  variant="outline"
                  onClick={fetchNews}
                  disabled={isLoading}
                  data-testid="button-refresh-news"
                >
                  Yangilash
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
