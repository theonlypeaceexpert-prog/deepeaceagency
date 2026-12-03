import { ArrowRight, Play } from "lucide-react";
import { Link } from "react-router-dom";

const HeroSection = () => {
  return (
    <section className="pt-32 pb-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent pointer-events-none" />
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-badge text-badge-foreground rounded-full text-sm font-medium">
              <span className="w-2 h-2 bg-primary rounded-full" />
              ECOM GROWTH STRATEGISTS
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-foreground">
              We Help Brands{" "}
              <span className="text-primary">Grow, Scale</span> & Convert
            </h1>
            <p className="text-lg text-muted-foreground max-w-lg">
              From Shopify design to full-funnel marketing — we build digital experiences that turn visitors into loyal customers and drive real revenue.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/contact" className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground font-medium rounded-lg hover:opacity-90 transition-opacity">
                Get Started <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/portfolio" className="inline-flex items-center gap-2 px-6 py-3 border border-border text-foreground font-medium rounded-lg hover:bg-secondary transition-colors">
                <Play className="w-4 h-4" /> View Portfolio
              </Link>
            </div>
            <div className="flex items-center gap-8 pt-4">
              <div><div className="text-2xl font-bold text-foreground">250+</div><div className="text-sm text-muted-foreground">Projects Delivered</div></div>
              <div className="w-px h-10 bg-border" />
              <div><div className="text-2xl font-bold text-foreground">$50M+</div><div className="text-sm text-muted-foreground">Revenue Generated</div></div>
              <div className="w-px h-10 bg-border" />
              <div><div className="text-2xl font-bold text-foreground">98%</div><div className="text-sm text-muted-foreground">Client Satisfaction</div></div>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-[390px]">
            <div className="absolute -inset-4 rounded-[2rem] bg-primary/10 blur-2xl" aria-hidden="true" />
            <div className="relative overflow-hidden rounded-2xl border border-primary/50 bg-secondary shadow-2xl shadow-primary/10 ring-1 ring-primary/20">
              <img
                src="/muhammad-founder.jpg"
                alt="Muhammad, Founder and CEO of DeePeace Agency"
                width={720}
                height={1000}
                fetchPriority="high"
                className="block w-full aspect-[3/4] object-cover object-top"
              />
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-white/15 bg-background/90 px-4 py-2 text-xs sm:text-sm font-semibold text-foreground shadow-lg backdrop-blur-md">
                Muhammad <span className="mx-1 text-primary">·</span><span className="text-primary">Founder &amp; CEO</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
