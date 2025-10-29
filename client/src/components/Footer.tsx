import { Sparkles } from 'lucide-react';
import { SiTelegram, SiFacebook, SiInstagram, SiLinkedin } from 'react-icons/si';

export default function Footer() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-card border-t border-border" data-testid="footer">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Sparkles className="w-6 h-6 text-brand-primary" />
              <span className="text-xl font-bold bg-gradient-to-r from-brand-primary to-brand-secondary bg-clip-text text-transparent">
                TexnoAI
              </span>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Sun'iy intellekt texnologiyalari yordamida biznesingizni
              yangi bosqichga olib chiqamiz.
            </p>
            {/* Social Media */}
            <div className="flex gap-3">
              <a
                href="https://t.me/texnoai"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-9 h-9 rounded-lg bg-muted hover-elevate active-elevate-2 transition-all"
                data-testid="link-footer-telegram"
              >
                <SiTelegram className="w-4 h-4" />
              </a>
              <a
                href="https://facebook.com/texnoai"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-9 h-9 rounded-lg bg-muted hover-elevate active-elevate-2 transition-all"
                data-testid="link-footer-facebook"
              >
                <SiFacebook className="w-4 h-4" />
              </a>
              <a
                href="https://instagram.com/texnoai"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-9 h-9 rounded-lg bg-muted hover-elevate active-elevate-2 transition-all"
                data-testid="link-footer-instagram"
              >
                <SiInstagram className="w-4 h-4" />
              </a>
              <a
                href="https://linkedin.com/company/texnoai"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-9 h-9 rounded-lg bg-muted hover-elevate active-elevate-2 transition-all"
                data-testid="link-footer-linkedin"
              >
                <SiLinkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4">Tez Havolalar</h3>
            <ul className="space-y-3">
              {['Bosh sahifa', 'Biz haqimizda', 'Xizmatlar', 'Portfolio'].map((item, index) => (
                <li key={index}>
                  <button
                    onClick={() => scrollToSection(item === 'Bosh sahifa' ? 'hero' : item === 'Biz haqimizda' ? 'about' : item === 'Xizmatlar' ? 'services' : 'portfolio')}
                    className="text-sm text-muted-foreground hover:text-foreground hover-elevate active-elevate-2 px-2 py-1 -ml-2 rounded transition-colors"
                    data-testid={`button-footer-link-${index}`}
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold mb-4">Xizmatlar</h3>
            <ul className="space-y-3">
              {['Veb-sayt yaratish', 'Telegram bot', 'AI Chatbot', 'Konsalting'].map((item, index) => (
                <li key={index}>
                  <button
                    onClick={() => scrollToSection('services')}
                    className="text-sm text-muted-foreground hover:text-foreground hover-elevate active-elevate-2 px-2 py-1 -ml-2 rounded transition-colors"
                    data-testid={`button-footer-service-${index}`}
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold mb-4">Aloqa</h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li>
                <a
                  href="tel:+998901234567"
                  className="hover:text-foreground hover-elevate active-elevate-2 px-2 py-1 -ml-2 rounded transition-colors inline-block"
                  data-testid="link-footer-phone"
                >
                  +998 90 123 45 67
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@texnoai.uz"
                  className="hover:text-foreground hover-elevate active-elevate-2 px-2 py-1 -ml-2 rounded transition-colors inline-block"
                  data-testid="link-footer-email"
                >
                  info@texnoai.uz
                </a>
              </li>
              <li className="px-2">Toshkent, O'zbekiston</li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-border mt-12 pt-8 text-center">
          <p className="text-sm text-muted-foreground" data-testid="text-footer-copyright">
            © {currentYear} TexnoAI. Barcha huquqlar himoyalangan.
          </p>
        </div>
      </div>
    </footer>
  );
}
