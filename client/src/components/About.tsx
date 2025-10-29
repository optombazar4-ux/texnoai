import { Award, Zap, HeadphonesIcon } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

export default function About() {
  const features = [
    {
      icon: Award,
      title: 'Tajriba',
      description: 'Professional jamoa va ko\'p yillik tajriba',
    },
    {
      icon: Zap,
      title: 'Innovatsiya',
      description: 'Zamonaviy texnologiyalar va AI yechimlari',
    },
    {
      icon: HeadphonesIcon,
      title: 'Qo\'llab-quvvatlash',
      description: '24/7 texnik yordam va maslahat',
    },
  ];

  return (
    <section
      id="about"
      className="py-16 sm:py-20 lg:py-24 bg-background"
      data-testid="section-about"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12 sm:mb-16 space-y-4">
            <h2
              className="text-3xl sm:text-4xl md:text-5xl font-bold"
              data-testid="text-about-title"
            >
              Biz <span className="text-brand-primary">Haqimizda</span>
            </h2>
            <p
              className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto"
              data-testid="text-about-description"
            >
              TexnoAI - bu zamonaviy sun'iy intellekt texnologiyalaridan foydalanib,
              biznesingiz uchun professional yechimlar yaratadigan kompaniya.
              Biz sizning g'oyalaringizni real mahsulotlarga aylantiramiz.
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-3 gap-6 sm:gap-8 mb-12">
            {features.map((feature, index) => (
              <Card
                key={index}
                className="hover-elevate active-elevate-2 transition-all duration-300 border-border"
                data-testid={`card-feature-${index}`}
              >
                <CardContent className="p-6 sm:p-8 text-center space-y-4">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-brand-primary/20 to-brand-secondary/20">
                    <feature.icon className="w-8 h-8 text-brand-primary" />
                  </div>
                  <h3 className="text-xl font-semibold">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Company Description */}
          <Card className="border-border">
            <CardContent className="p-6 sm:p-8 lg:p-10">
              <div className="prose prose-lg dark:prose-invert max-w-none">
                <p className="text-foreground leading-relaxed">
                  Biz O'zbekistonda sun'iy intellekt sohasida faoliyat yurituvchi yetakchi
                  kompaniyalardan birimiz. Bizning jamoamiz tajribali dasturchilar,
                  dizaynerlar va AI mutaxassislaridan iborat. Har bir loyihaga individual
                  yondashuv va zamonaviy texnologiyalardan foydalanib, mijozlarimizga
                  eng yaxshi natijalarni taqdim etamiz.
                </p>
                <p className="text-foreground leading-relaxed mt-4">
                  Google Gemini AI, React, Node.js va boshqa zamonaviy texnologiyalar
                  yordamida web-saytlar, Telegram botlar, chatbotlar va boshqa AI
                  yechimlarini yaratamiz. Bizning maqsadimiz - texnologiyani biznes
                  uchun qulay va foydali qilish.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
