import { ArrowRight, Phone, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function CTA() {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      className="py-16 sm:py-20 lg:py-24 bg-gradient-to-br from-brand-primary/20 via-purple-500/20 to-brand-secondary/20 relative overflow-hidden"
      data-testid="section-cta"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSA2MCAwIEwgMCAwIDAgNjAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyNTUsMjU1LDI1NSwwLjA1KSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-30" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <h2
            className="text-3xl sm:text-4xl md:text-5xl font-bold"
            data-testid="text-cta-title"
          >
            Loyihangizni <span className="text-brand-primary">Boshlaymizmi?</span>
          </h2>

          <p
            className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto"
            data-testid="text-cta-description"
          >
            Bizning professional jamoamiz sizning g'oyalaringizni real mahsulotga
            aylantirish uchun tayyor. Bugun biz bilan bog'laning!
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Button
              size="lg"
              className="min-w-[200px] group"
              onClick={scrollToContact}
              data-testid="button-cta-contact"
            >
              Bog'lanish
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>

          {/* Contact Info */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-12 pt-8 text-sm">
            <a
              href="tel:+998901234567"
              className="flex items-center gap-2 text-muted-foreground hover:text-foreground hover-elevate active-elevate-2 px-3 py-2 rounded-md transition-colors"
              data-testid="link-cta-phone"
            >
              <Phone className="w-4 h-4" />
              <span>+998 90 123 45 67</span>
            </a>
            <a
              href="mailto:info@texnoai.uz"
              className="flex items-center gap-2 text-muted-foreground hover:text-foreground hover-elevate active-elevate-2 px-3 py-2 rounded-md transition-colors"
              data-testid="link-cta-email"
            >
              <Mail className="w-4 h-4" />
              <span>info@texnoai.uz</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
