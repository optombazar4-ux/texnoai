import { useState } from 'react';
import { Send, Sparkles, Loader2 } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';

export default function AIAdvisor() {
  const [userInput, setUserInput] = useState('');
  const [recommendations, setRecommendations] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userInput.trim()) return;

    setIsLoading(true);
    
    try {
      const response = await fetch('/api/ai/recommendations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userInput }),
      });
      const data = await response.json();
      setRecommendations(data || []);
    } catch (error) {
      console.error('Recommendations error:', error);
    }
    setIsLoading(false);
  };

  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-card/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <Card className="border-border">
            <CardHeader className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-brand-primary/20 to-brand-secondary/20 mx-auto mb-4">
                <Sparkles className="w-8 h-8 text-brand-primary" />
              </div>
              <CardTitle className="text-2xl sm:text-3xl">AI Maslahatchi</CardTitle>
              <CardDescription className="text-base sm:text-lg">
                Bizga qiziqishlaringiz haqida ayting, biz sizga mos loyihalarni tavsiya qilamiz
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-6">
              {/* Input Form */}
              <form onSubmit={handleSubmit} className="flex gap-2">
                <Input
                  value={userInput}
                  onChange={(e) => setUserInput(e.target.value)}
                  placeholder="Masalan: AI chatbot yaratish, web-sayt..."
                  className="flex-1"
                  data-testid="input-ai-advisor"
                  disabled={isLoading}
                />
                <Button
                  type="submit"
                  disabled={isLoading || !userInput.trim()}
                  data-testid="button-ai-advisor-submit"
                >
                  {isLoading ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    <Send className="w-5 h-5" />
                  )}
                </Button>
              </form>

              {/* Recommendations */}
              {recommendations.length > 0 && (
                <div className="space-y-4">
                  <h3 className="font-semibold text-lg">Tavsiyalar:</h3>
                  {recommendations.map((rec, index) => (
                    <Card key={index} className="border-border">
                      <CardContent className="p-4">
                        <div className="flex items-start gap-3">
                          <Badge variant="secondary">{rec.type === 'portfolio' ? 'Portfolio' : 'Blog'}</Badge>
                          <div className="flex-1">
                            <h4 className="font-semibold">{rec.title}</h4>
                            <p className="text-sm text-muted-foreground mt-1">{rec.reason}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
