import { Link } from 'wouter';
import { Calendar, Clock, ArrowRight } from 'lucide-react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useQuery } from '@tanstack/react-query';
import type { BlogPost } from '@shared/schema';

export default function Blog() {
  const { data: blogPosts = [], isLoading } = useQuery<BlogPost[]>({
    queryKey: ['/api/blog'],
  });

  if (isLoading) {
    return (
      <section id="blog" className="py-16 sm:py-20 lg:py-24 bg-card/30" data-testid="section-blog">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="animate-pulse text-muted-foreground">Yuklanmoqda...</div>
          </div>
        </div>
      </section>
    );
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('uz-UZ', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <section
      id="blog"
      className="py-16 sm:py-20 lg:py-24 bg-card/30"
      data-testid="section-blog"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12 sm:mb-16 space-y-4">
            <h2
              className="text-3xl sm:text-4xl md:text-5xl font-bold"
              data-testid="text-blog-title"
            >
              Bizning <span className="text-brand-primary">Blog</span>
            </h2>
            <p
              className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto"
              data-testid="text-blog-description"
            >
              Texnologiya, AI va biznes haqida foydali maqolalar. Yangi tendentsiyalar
              va eng yaxshi amaliyotlar bilan tanishing.
            </p>
          </div>

          {/* Blog Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {blogPosts.map((post) => (
              <Card
                key={post.id}
                className="group hover-elevate transition-all duration-300 overflow-hidden border-border flex flex-col"
                data-testid={`card-blog-${post.id}`}
              >
                {/* Image */}
                <div className="relative overflow-hidden aspect-video">
                  <img
                    src={post.imageUrl}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                <CardHeader>
                  {/* Metadata */}
                  <div className="flex items-center gap-4 text-sm text-muted-foreground mb-2">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      <span>{formatDate(post.date)}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      <span>{post.readTime}</span>
                    </div>
                  </div>

                  <CardTitle className="text-xl line-clamp-2">{post.title}</CardTitle>
                </CardHeader>

                <CardContent className="flex-1">
                  <CardDescription className="text-base line-clamp-3">
                    {post.excerpt}
                  </CardDescription>
                </CardContent>

                <CardFooter>
                  <Link href={`/blog/${post.id}`}>
                    <Button
                      variant="ghost"
                      className="group/btn p-0 h-auto font-semibold text-brand-primary hover:text-brand-primary"
                      data-testid={`button-blog-read-${post.id}`}
                    >
                      Batafsil o'qish
                      <ArrowRight className="ml-2 w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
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
