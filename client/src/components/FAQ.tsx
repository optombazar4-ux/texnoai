import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

export default function FAQ() {
  const faqs = [
    {
      question: 'Xizmatlar narxi qancha?',
      answer: 'Har bir loyiha o\'ziga xos bo\'lgani uchun narx individual hisoblanadi. Loyihaning murakkabligi, vaqt va texnologiyalarga qarab narx belgilanadi. Bepul konsultatsiya uchun biz bilan bog\'laning.',
    },
    {
      question: 'Loyiha yaratish uchun qancha vaqt ketadi?',
      answer: 'Oddiy web-sayt 1-2 hafta, murakkab AI yechimlari 1-3 oy vaqt olishi mumkin. Aniq muddatni loyiha talablariga qarab belgilaymiz va shartnomada ko\'rsatamiz.',
    },
    {
      question: 'Qo\'llab-quvvatlash xizmati bormi?',
      answer: 'Ha, biz 24/7 texnik qo\'llab-quvvatlash xizmatini taklif qilamiz. Loyiha topshirilgandan so\'ng ham to\'liq texnik yordam va yangilanishlar bilan ta\'minlaymiz.',
    },
    {
      question: 'Qanday texnologiyalardan foydalanasiz?',
      answer: 'Biz zamonaviy texnologiyalardan foydalanamiz: React, Node.js, Python, Google Gemini AI, Telegram Bot API va boshqalar. Har bir loyiha uchun eng mos texnologiyani tanlaymiz.',
    },
    {
      question: 'Portfolio loyihalarini ko\'rish mumkinmi?',
      answer: 'Albatta! Yuqoridagi Portfolio bo\'limida bizning bajargan ishlarimizni ko\'rishingiz mumkin. Har bir loyiha haqida batafsil ma\'lumot olish uchun "Batafsil" tugmasini bosing.',
    },
    {
      question: 'Bepul konsultatsiya olish mumkinmi?',
      answer: 'Ha, birinchi konsultatsiya mutlaqo bepul. Siz bizga o\'z g\'oyangiz yoki loyihangiz haqida aytasiz, biz esa eng yaxshi yechimni taklif qilamiz va taxminiy narx-smeta taqdim etamiz.',
    },
  ];

  return (
    <section
      id="faq"
      className="py-16 sm:py-20 lg:py-24 bg-background"
      data-testid="section-faq"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12 sm:mb-16 space-y-4">
            <h2
              className="text-3xl sm:text-4xl md:text-5xl font-bold"
              data-testid="text-faq-title"
            >
              Ko'p So'raladigan <span className="text-brand-primary">Savollar</span>
            </h2>
            <p
              className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto"
              data-testid="text-faq-description"
            >
              Mijozlarimiz tez-tez so'raydigan savollarga javoblar
            </p>
          </div>

          {/* FAQ Accordion */}
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="border border-border rounded-md px-6 hover-elevate transition-all"
                data-testid={`faq-item-${index}`}
              >
                <AccordionTrigger className="text-left text-base sm:text-lg font-semibold hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground text-base leading-relaxed pt-2">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
