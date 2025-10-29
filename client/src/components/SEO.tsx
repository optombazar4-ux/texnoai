import { useEffect } from 'react';

interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string;
  image?: string;
  url?: string;
}

export default function SEO({
  title = "TexnoAI - Sun'iy Intellekt Yechimlari",
  description = "Professional AI-powered biznes yechimlari. Web-sayt yaratish, Telegram botlar, AI chatbot, va boshqa innovatsion texnologik xizmatlar.",
  keywords = "AI, sun'iy intellekt, web sayt, telegram bot, chatbot, texnologiya, O'zbekiston",
  image = "/og-image.png",
  url = typeof window !== 'undefined' ? window.location.href : '',
}: SEOProps) {
  useEffect(() => {
    document.title = title;

    // Meta tags
    const metaTags: { [key: string]: string } = {
      'description': description,
      'keywords': keywords,
      // Open Graph
      'og:title': title,
      'og:description': description,
      'og:image': image,
      'og:url': url,
      'og:type': 'website',
      // Twitter Card
      'twitter:card': 'summary_large_image',
      'twitter:title': title,
      'twitter:description': description,
      'twitter:image': image,
    };

    Object.entries(metaTags).forEach(([name, content]) => {
      let meta = document.querySelector(`meta[name="${name}"]`) ||
                 document.querySelector(`meta[property="${name}"]`);
      
      if (!meta) {
        meta = document.createElement('meta');
        if (name.startsWith('og:') || name.startsWith('twitter:')) {
          meta.setAttribute('property', name);
        } else {
          meta.setAttribute('name', name);
        }
        document.head.appendChild(meta);
      }
      
      meta.setAttribute('content', content);
    });
  }, [title, description, keywords, image, url]);

  return null;
}
