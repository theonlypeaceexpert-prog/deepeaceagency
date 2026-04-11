import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  { q: "How long does a typical project take?", a: "Most projects are completed within 4-8 weeks, depending on scope and complexity. We'll provide a detailed timeline during our initial consultation." },
  { q: "Do you work with brands outside of eCommerce?", a: "While eCommerce is our specialty, we also work with SaaS companies, service businesses, and other digital brands looking to grow their online presence." },
  { q: "What makes PeaceAgency different from other agencies?", a: "We combine strategic thinking with world-class design and data-driven marketing. Our team has generated over $50M in revenue for our clients." },
  { q: "Can I see examples of your previous work?", a: "Absolutely! Check out our portfolio section above or reach out to us for detailed case studies relevant to your industry." },
  { q: "Do you offer ongoing support after launch?", a: "Yes, we offer ongoing retainer packages for continued optimization, marketing, and support to ensure long-term growth." },
  { q: "What platforms do you work with?", a: "We primarily work with Shopify and Shopify Plus, but also have experience with WooCommerce, BigCommerce, and custom solutions." },
];

const FAQSection = () => {
  return (
    <section id="faq" className="py-20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-flex px-4 py-1.5 bg-badge text-badge-foreground rounded-full text-sm font-medium mb-4">
            FAQ
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Frequently Asked Questions</h2>
          <p className="text-muted-foreground">Got questions? We've got answers.</p>
        </div>

        <div className="max-w-2xl mx-auto">
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((faq, i) => (
              <AccordionItem key={i} value={`item-${i}`} className="border border-border rounded-xl px-6">
                <AccordionTrigger className="text-foreground text-sm font-medium hover:no-underline">{faq.q}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground text-sm">{faq.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
