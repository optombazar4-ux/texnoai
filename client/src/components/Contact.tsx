import { useState } from 'react';
import { MapPin, Phone, Mail, Send, Loader2 } from 'lucide-react';
import { SiTelegram, SiFacebook, SiInstagram, SiLinkedin } from 'react-icons/si';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { contactFormSchema, type ContactFormData } from '@shared/schema';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const form = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: '',
      email: '',
      message: '',
    },
  });

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      console.log('Contact form:', data);
      toast({
        title: 'Xabar yuborildi!',
        description: 'Tez orada siz bilan bog\'lanamiz.',
      });
      form.reset();
      setIsSubmitting(false);
    }, 1500);
  };

  return (
    <section
      id="contact"
      className="py-16 sm:py-20 lg:py-24 bg-background"
      data-testid="section-contact"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12 sm:mb-16 space-y-4">
            <h2
              className="text-3xl sm:text-4xl md:text-5xl font-bold"
              data-testid="text-contact-title"
            >
              Biz bilan <span className="text-brand-primary">Bog'laning</span>
            </h2>
            <p
              className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto"
              data-testid="text-contact-description"
            >
              Savollaringiz bormi? Loyiha haqida gaplashmoqchimisiz? Biz bilan bog'laning!
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
            {/* Contact Form */}
            <Card className="border-border">
              <CardContent className="p-6 sm:p-8">
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Ismingiz</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="Ali Valiyev"
                              {...field}
                              data-testid="input-contact-name"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Email</FormLabel>
                          <FormControl>
                            <Input
                              type="email"
                              placeholder="ali@example.com"
                              {...field}
                              data-testid="input-contact-email"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="message"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Xabar</FormLabel>
                          <FormControl>
                            <Textarea
                              placeholder="Sizning xabaringiz..."
                              rows={5}
                              {...field}
                              data-testid="input-contact-message"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <Button
                      type="submit"
                      className="w-full"
                      disabled={isSubmitting}
                      data-testid="button-contact-submit"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="mr-2 w-5 h-5 animate-spin" />
                          Yuborilmoqda...
                        </>
                      ) : (
                        <>
                          <Send className="mr-2 w-5 h-5" />
                          Xabar Yuborish
                        </>
                      )}
                    </Button>
                  </form>
                </Form>
              </CardContent>
            </Card>

            {/* Contact Info */}
            <div className="space-y-6">
              <Card className="border-border">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-gradient-to-br from-brand-primary/20 to-brand-secondary/20 flex-shrink-0">
                      <Phone className="w-6 h-6 text-brand-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">Telefon</h3>
                      <a
                        href="tel:+998901234567"
                        className="text-muted-foreground hover:text-foreground transition-colors"
                        data-testid="link-contact-phone"
                      >
                        +998 90 123 45 67
                      </a>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-border">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-gradient-to-br from-brand-primary/20 to-brand-secondary/20 flex-shrink-0">
                      <Mail className="w-6 h-6 text-brand-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">Email</h3>
                      <a
                        href="mailto:info@texnoai.uz"
                        className="text-muted-foreground hover:text-foreground transition-colors"
                        data-testid="link-contact-email"
                      >
                        info@texnoai.uz
                      </a>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-border">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-gradient-to-br from-brand-primary/20 to-brand-secondary/20 flex-shrink-0">
                      <MapPin className="w-6 h-6 text-brand-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">Manzil</h3>
                      <p className="text-muted-foreground" data-testid="text-contact-address">
                        Toshkent, O'zbekiston
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Social Media */}
              <Card className="border-border">
                <CardContent className="p-6">
                  <h3 className="font-semibold mb-4">Ijtimoiy tarmoqlar</h3>
                  <div className="flex gap-3">
                    <a
                      href="https://t.me/texnoai"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center w-10 h-10 rounded-lg bg-muted hover-elevate active-elevate-2 transition-all"
                      data-testid="link-social-telegram"
                    >
                      <SiTelegram className="w-5 h-5" />
                    </a>
                    <a
                      href="https://facebook.com/texnoai"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center w-10 h-10 rounded-lg bg-muted hover-elevate active-elevate-2 transition-all"
                      data-testid="link-social-facebook"
                    >
                      <SiFacebook className="w-5 h-5" />
                    </a>
                    <a
                      href="https://instagram.com/texnoai"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center w-10 h-10 rounded-lg bg-muted hover-elevate active-elevate-2 transition-all"
                      data-testid="link-social-instagram"
                    >
                      <SiInstagram className="w-5 h-5" />
                    </a>
                    <a
                      href="https://linkedin.com/company/texnoai"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center w-10 h-10 rounded-lg bg-muted hover-elevate active-elevate-2 transition-all"
                      data-testid="link-social-linkedin"
                    >
                      <SiLinkedin className="w-5 h-5" />
                    </a>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
