import { Link } from 'wouter';
import { ExternalLink } from 'lucide-react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useQuery } from '@tanstack/react-query';
import type { PortfolioItem } from '@shared/schema';

export default function Portfolio() {
  const { data: portfolioItems = [], isLoading } = useQuery<PortfolioItem[]>({
    queryKey: ['/api/portfolio'],
  });

  if (isLoading) {
    return (
      <section id="portfolio" className="py-16 sm:py-20 lg:py-24 bg-background" data-testid="section-portfolio">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="animate-pulse text-muted-foreground">Yuklanmoqda...</div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="portfolio"
      className="py-16 sm:py-20 lg:py-24 bg-background"
      data-testid="section-portfolio"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12 sm:mb-16 space-y-4">
            <h2
              className="text-3xl sm:text-4xl md:text-5xl font-bold"
              data-testid="text-portfolio-title"
            >
              Bizning <span className="text-brand-primary">Portfolio</span>
            </h2>
            <p
              className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto"
              data-testid="text-portfolio-description"
            >
              Biz bajargan loyihalarimiz bilan tanishing. Har bir loyiha zamonaviy
              texnologiyalar va mijoz talablariga muvofiq yaratilgan.
            </p>
          </div>

          {/* Portfolio Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {portfolioItems.map((item) => (
              <Card
                key={item.id}
                className="group hover-elevate transition-all duration-300 overflow-hidden border-border"
                data-testid={`card-portfolio-${item.id}`}
              >
                {/* Image */}
                <div className="relative overflow-hidden aspect-video">
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>

                <CardHeader>
                  <CardTitle className="text-xl">{item.title}</CardTitle>
                </CardHeader>

                <CardContent>
                  <CardDescription className="text-base line-clamp-2">
                    {item.description}
                  </CardDescription>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mt-4">
                    {item.tags.map((tag, index) => (
                      <Badge
                        key={index}
                        variant="secondary"
                        className="text-xs"
                        data-testid={`badge-tag-${tag}`}
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </CardContent>

                <CardFooter>
                  <Link href={`/portfolio/${item.id}`}>
                    <Button
                      variant="outline"
                      className="w-full group/btn"
                      data-testid={`button-portfolio-detail-${item.id}`}
                    >
                      Batafsil
                      <ExternalLink className="ml-2 w-4 h-4 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
                    </Button>
                  </Link>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
