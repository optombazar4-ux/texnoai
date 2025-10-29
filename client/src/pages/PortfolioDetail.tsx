import { useEffect, useState } from 'react';
import { useRoute, Link } from 'wouter';
import { ArrowLeft, ExternalLink, CheckCircle2 } from 'lucide-react';
import SEO from '@/components/SEO';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import type { PortfolioItem } from '@shared/schema';

export default function PortfolioDetail() {
  const [, params] = useRoute('/portfolio/:id');
  const [portfolio, setPortfolio] = useState<PortfolioItem | null>(null);

  useEffect(() => {
    const fetchPortfolio = async () => {
      try {
        const response = await fetch(`/api/portfolio/${params?.id}`);
        if (response.ok) {
          const data = await response.json();
          setPortfolio(data);
        }
      } catch (error) {
        console.error('Failed to fetch portfolio:', error);
      }
    };

    if (params?.id) {
      fetchPortfolio();
    }
  }, [params?.id]);

  if (!portfolio) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Yuklanmoqda...</h2>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <SEO
        title={`${portfolio.title} - TexnoAI Portfolio`}
        description={portfolio.description}
        image={portfolio.imageUrl}
      />
      <Header />
      
      <main className="pt-20">
        {/* Hero Image */}
        <div className="relative h-[400px] sm:h-[500px] overflow-hidden">
          <img
            src={portfolio.imageUrl}
            alt={portfolio.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 -mt-32 relative z-10">
          <div className="max-w-4xl mx-auto">
            <Card className="border-border">
              <CardContent className="p-6 sm:p-8 lg:p-12">
                {/* Back Button */}
                <Link href="/#portfolio">
                  <Button variant="ghost" className="mb-6" data-testid="button-back">
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Orqaga
                  </Button>
                </Link>

                {/* Title and Tags */}
                <div className="space-y-4 mb-8">
                  <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold" data-testid="text-portfolio-title">
                    {portfolio.title}
                  </h1>
                  <div className="flex flex-wrap gap-2">
                    {portfolio.tags.map((tag, index) => (
                      <Badge key={index} variant="secondary" data-testid={`badge-tag-${tag}`}>
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Description */}
                <div className="prose prose-lg dark:prose-invert max-w-none mb-8">
                  <p className="text-lg text-muted-foreground leading-relaxed" data-testid="text-portfolio-description">
                    {portfolio.description}
                  </p>
                </div>

                {/* Features */}
                {portfolio.features && portfolio.features.length > 0 && (
                  <div className="mb-8">
                    <h2 className="text-2xl font-semibold mb-4">Xususiyatlar</h2>
                    <div className="grid sm:grid-cols-2 gap-4">
                      {portfolio.features.map((feature, index) => (
                        <div
                          key={index}
                          className="flex items-start gap-3 p-4 rounded-lg bg-muted/50"
                          data-testid={`feature-${index}`}
                        >
                          <CheckCircle2 className="w-5 h-5 text-brand-secondary flex-shrink-0 mt-0.5" />
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Demo Link */}
                {portfolio.demoUrl && (
                  <div className="pt-6 border-t border-border">
                    <Button asChild size="lg" className="w-full sm:w-auto" data-testid="button-demo">
                      <a href={portfolio.demoUrl} target="_blank" rel="noopener noreferrer">
                        Demo ko'rish
                        <ExternalLink className="ml-2 w-5 h-5" />
                      </a>
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>

        {/* CTA Section */}
        <section className="py-16 sm:py-20 bg-card/30 mt-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold mb-4">
              O'zingizning loyihangizni boshlaymizmi?
            </h2>
            <p className="text-lg text-muted-foreground mb-6 max-w-2xl mx-auto">
              Biz sizning g'oyalaringizni real mahsulotga aylantiramiz
            </p>
            <Link href="/#contact">
              <Button size="lg" data-testid="button-contact-cta">
                Bog'lanish
              </Button>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
