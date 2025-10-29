import {
  Globe,
  MessageSquare,
  Bot,
  Image as ImageIcon,
  FileText,
  Cog,
  Smartphone,
  Cpu,
  Lightbulb,
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function Services() {
  const services = [
    {
      icon: Globe,
      title: 'Veb-sayt yaratish',
      description: 'Zamonaviy va responsive web-saytlar yaratamiz',
    },
    {
      icon: MessageSquare,
      title: 'Telegram bot',
      description: 'Biznesingiz uchun maxsus Telegram botlar',
    },
    {
      icon: Bot,
      title: 'AI Chatbot',
      description: 'Sun\'iy intellekt asosidagi chatbot yechimlari',
    },
    {
      icon: ImageIcon,
      title: 'Rasm generatsiya',
      description: 'AI yordamida professional rasmlar yaratish',
    },
    {
      icon: FileText,
      title: 'Matn tahlili',
      description: 'Katta hajmdagi matnlarni tahlil qilish va xulosalash',
    },
    {
      icon: Cog,
      title: 'Avtomatlashtirish',
      description: 'Biznes jarayonlarini avtomatlashtirish',
    },
    {
      icon: Smartphone,
      title: 'Mobil ilovalar',
      description: 'iOS va Android uchun mobil ilovalar',
    },
    {
      icon: Cpu,
      title: 'AI integratsiya',
      description: 'Mavjud tizimga AI qo\'shish',
    },
    {
      icon: Lightbulb,
      title: 'Konsalting',
      description: 'Texnologik maslahat va strategiya',
    },
  ];

  return (
    <section
      id="services"
      className="py-16 sm:py-20 lg:py-24 bg-card/30"
      data-testid="section-services"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12 sm:mb-16 space-y-4">
            <h2
              className="text-3xl sm:text-4xl md:text-5xl font-bold"
              data-testid="text-services-title"
            >
              Bizning <span className="text-brand-primary">Xizmatlarimiz</span>
            </h2>
            <p
              className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto"
              data-testid="text-services-description"
            >
              Biz zamonaviy texnologiyalar va AI yordamida turli xil xizmatlarni taklif qilamiz.
              Sizning biznesingiz uchun eng mos yechimni topamiz.
            </p>
          </div>

          {/* Services Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {services.map((service, index) => (
              <Card
                key={index}
                className="group hover-elevate active-elevate-2 transition-all duration-300 border-border"
                data-testid={`card-service-${index}`}
              >
                <CardHeader>
                  <div className="inline-flex items-center justify-center w-14 h-14 rounded-lg bg-gradient-to-br from-brand-primary/20 to-brand-secondary/20 mb-4 group-hover:scale-110 transition-transform">
                    <service.icon className="w-7 h-7 text-brand-primary" />
                  </div>
                  <CardTitle className="text-xl">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">
                    {service.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
