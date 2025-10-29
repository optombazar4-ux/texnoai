import { useState } from 'react';
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

export default function Testimonials() {
  const testimonials = [
    {
      id: '1',
      name: 'Anvar Karimov',
      company: 'TechCorp',
      position: 'CEO',
      rating: 5,
      review: 'TexnoAI jamoasi bizning kompaniyamiz uchun ajoyib AI chatbot yaratdi. Mijozlar bilan muloqot sifati sezilarli darajada yaxshilandi. Professional yondashuv va tez yetkazib berish uchun rahmat!',
      avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Anvar',
    },
    {
      id: '2',
      name: 'Nilufar Rahimova',
      company: 'StartUp UZ',
      position: 'Founder',
      rating: 5,
      review: 'Biz uchun zamonaviy web-sayt va Telegram bot yaratishdi. Natija kutganimizdan ham yaxshi bo\'ldi. Texnologiya va dizayn jihatidan juda yuqori darajada. Albatta tavsiya qilaman!',
      avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Nilufar',
    },
    {
      id: '3',
      name: 'Jasur Alimov',
      company: 'Digital Solutions',
      position: 'Director',
      rating: 5,
      review: 'AI texnologiyalari bo\'yicha konsalting xizmati va integaratsiya uchun TexnoAI bilan ishladik. Ularning bilimi va tajribasi bizga katta yordam berdi. Hamkorlikni davom ettiramiz!',
      avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Jasur',
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const currentTestimonial = testimonials[currentIndex];

  return (
    <section
      className="py-16 sm:py-20 lg:py-24 bg-background"
      data-testid="section-testimonials"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12 sm:mb-16 space-y-4">
            <h2
              className="text-3xl sm:text-4xl md:text-5xl font-bold"
              data-testid="text-testimonials-title"
            >
              Mijozlar <span className="text-brand-primary">Fikrlari</span>
            </h2>
            <p
              className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto"
              data-testid="text-testimonials-description"
            >
              Bizning mijozlarimiz loyihalar haqida nima deyishadi
            </p>
          </div>

          {/* Testimonial Card */}
          <Card className="relative border-border overflow-hidden">
            <div className="absolute top-6 right-6 opacity-10">
              <Quote className="w-24 h-24 text-brand-primary" />
            </div>

            <CardContent className="p-8 sm:p-12 relative">
              <div className="space-y-6">
                {/* Rating */}
                <div className="flex gap-1" data-testid="rating-stars">
                  {Array.from({ length: currentTestimonial.rating }).map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-brand-secondary text-brand-secondary" />
                  ))}
                </div>

                {/* Review Text */}
                <p
                  className="text-lg sm:text-xl text-foreground leading-relaxed"
                  data-testid={`text-review-${currentTestimonial.id}`}
                >
                  "{currentTestimonial.review}"
                </p>

                {/* Author Info */}
                <div className="flex items-center gap-4 pt-4">
                  <Avatar className="w-16 h-16">
                    <AvatarImage src={currentTestimonial.avatarUrl} alt={currentTestimonial.name} />
                    <AvatarFallback>{currentTestimonial.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="font-semibold text-lg" data-testid="text-author-name">
                      {currentTestimonial.name}
                    </div>
                    <div className="text-muted-foreground" data-testid="text-author-position">
                      {currentTestimonial.position}, {currentTestimonial.company}
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <Button
              variant="outline"
              size="icon"
              onClick={prevTestimonial}
              data-testid="button-testimonial-prev"
            >
              <ChevronLeft className="w-5 h-5" />
            </Button>

            {/* Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    index === currentIndex
                      ? 'bg-brand-primary w-8'
                      : 'bg-muted-foreground/30 hover-elevate'
                  }`}
                  data-testid={`button-dot-${index}`}
                />
              ))}
            </div>

            <Button
              variant="outline"
              size="icon"
              onClick={nextTestimonial}
              data-testid="button-testimonial-next"
            >
              <ChevronRight className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
