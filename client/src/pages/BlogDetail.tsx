import { useEffect, useState } from 'react';
import { useRoute, Link } from 'wouter';
import { ArrowLeft, Calendar, Clock, Share2, Facebook, Twitter, Linkedin } from 'lucide-react';
import SEO from '@/components/SEO';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { BlogPost } from '@shared/schema';

export default function BlogDetail() {
  const [, params] = useRoute('/blog/:id');
  const [blog, setBlog] = useState<BlogPost | null>(null);

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        const response = await fetch(`/api/blog/${params?.id}`);
        if (response.ok) {
          const data = await response.json();
          setBlog(data);
        }
      } catch (error) {
        console.error('Failed to fetch blog:', error);
      }
    };

    if (params?.id) {
      fetchBlog();
    }
  }, [params?.id]);

  if (!blog) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Yuklanmoqda...</h2>
        </div>
      </div>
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

  const shareUrl = typeof window !== 'undefined' ? window.location.href : '';

  return (
    <div className="min-h-screen">
      <SEO
        title={`${blog.title} - TexnoAI Blog`}
        description={blog.excerpt}
        image={blog.imageUrl}
      />
      <Header />
      
      <main className="pt-20">
        {/* Hero Image */}
        <div className="relative h-[400px] sm:h-[500px] overflow-hidden">
          <img
            src={blog.imageUrl}
            alt={blog.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 -mt-32 relative z-10">
          <div className="max-w-4xl mx-auto">
            <Card className="border-border">
              <CardContent className="p-6 sm:p-8 lg:p-12">
                {/* Back Button */}
                <Link href="/#blog">
                  <Button variant="ghost" className="mb-6" data-testid="button-back">
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Orqaga
                  </Button>
                </Link>

                {/* Metadata */}
                <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-6">
                  <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    <span data-testid="text-blog-date">{formatDate(blog.date)}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    <span data-testid="text-blog-readtime">{blog.readTime}</span>
                  </div>
                </div>

                {/* Title */}
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6" data-testid="text-blog-title">
                  {blog.title}
                </h1>

                {/* Tags */}
                {blog.tags && blog.tags.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-8">
                    {blog.tags.map((tag, index) => (
                      <Badge key={index} variant="secondary" data-testid={`badge-tag-${tag}`}>
                        {tag}
                      </Badge>
                    ))}
                  </div>
                )}

                {/* Content */}
                <div 
                  className="prose prose-lg dark:prose-invert max-w-none mb-8"
                  dangerouslySetInnerHTML={{ __html: blog.content }}
                  data-testid="blog-content"
                />

                {/* Share Buttons */}
                <div className="pt-8 border-t border-border">
                  <div className="flex items-center gap-4">
                    <span className="font-semibold flex items-center gap-2">
                      <Share2 className="w-5 h-5" />
                      Ulashish:
                    </span>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="icon"
                        asChild
                        data-testid="button-share-facebook"
                      >
                        <a
                          href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Facebook className="w-4 h-4" />
                        </a>
                      </Button>
                      <Button
                        variant="outline"
                        size="icon"
                        asChild
                        data-testid="button-share-twitter"
                      >
                        <a
                          href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(blog.title)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Twitter className="w-4 h-4" />
                        </a>
                      </Button>
                      <Button
                        variant="outline"
                        size="icon"
                        asChild
                        data-testid="button-share-linkedin"
                      >
                        <a
                          href={`https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(shareUrl)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Linkedin className="w-4 h-4" />
                        </a>
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* CTA Section */}
        <section className="py-16 sm:py-20 bg-card/30 mt-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold mb-4">
              Boshqa maqolalarni o'qing
            </h2>
            <Link href="/#blog">
              <Button size="lg" data-testid="button-blog-cta">
                Blogga qaytish
              </Button>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
