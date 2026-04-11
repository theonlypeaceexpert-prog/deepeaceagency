import { useState } from "react";
import { ChevronLeft, ChevronRight, Star, Quote } from "lucide-react";

const testimonials = [
  {
    quote: "PeaceAgency completely transformed our online presence. Our Shopify store went from $20K/month to $85K/month in just 6 months. Their strategy and design work is world-class.",
    name: "Sarah Chen",
    role: "Founder, Luxe Fashion Co.",
  },
  {
    quote: "Working with PeaceAgency felt like having an in-house growth team. Their attention to detail and strategic thinking helped us 3x our conversion rate in under a year.",
    name: "Alex Rivera",
    role: "Co-Founder, Casa Living",
  },
  {
    quote: "The rebrand and new website PeaceAgency delivered exceeded all expectations. We saw a 2x increase in organic traffic within the first quarter.",
    name: "Maya Johnson",
    role: "CEO, Glow Skincare",
  },
];

const TestimonialsSection = () => {
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((c) => (c === 0 ? testimonials.length - 1 : c - 1));
  const next = () => setCurrent((c) => (c === testimonials.length - 1 ? 0 : c + 1));

  return (
    <section className="py-20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-flex px-4 py-1.5 bg-badge text-badge-foreground rounded-full text-sm font-medium mb-4">
            TESTIMONIALS
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">What Our Clients Say</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Don't just take our word for it — hear from the brands we've helped grow.
          </p>
        </div>

        <div className="max-w-2xl mx-auto">
          <div className="bg-card border border-border rounded-2xl p-8 md:p-10 relative">
            <Quote className="absolute top-8 right-8 w-10 h-10 text-muted/80" />
            <div className="flex gap-1 mb-6">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-primary text-primary" />
              ))}
            </div>
            <p className="text-foreground text-lg leading-relaxed mb-8">
              "{testimonials[current].quote}"
            </p>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-secondary rounded-full flex items-center justify-center text-foreground font-semibold text-sm">
                  {testimonials[current].name.split(" ").map(n => n[0]).join("")}
                </div>
                <div>
                  <div className="font-semibold text-foreground text-sm">{testimonials[current].name}</div>
                  <div className="text-muted-foreground text-xs">{testimonials[current].role}</div>
                </div>
              </div>
              <div className="flex gap-2">
                <button onClick={prev} className="w-9 h-9 border border-border rounded-lg flex items-center justify-center hover:bg-secondary transition-colors">
                  <ChevronLeft className="w-4 h-4 text-foreground" />
                </button>
                <button onClick={next} className="w-9 h-9 border border-border rounded-lg flex items-center justify-center hover:bg-secondary transition-colors">
                  <ChevronRight className="w-4 h-4 text-foreground" />
                </button>
              </div>
            </div>

            <div className="flex justify-center gap-2 mt-6">
              {testimonials.map((_, i) => (
                <button key={i} onClick={() => setCurrent(i)} className={`h-1.5 rounded-full transition-all ${i === current ? "w-8 bg-primary" : "w-4 bg-border"}`} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
