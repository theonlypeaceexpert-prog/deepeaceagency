import { ArrowRight, Play } from "lucide-react";
import { Link } from "react-router-dom";
import heroLaptop from "@/assets/hero-laptop.jpg";

const HeroSection = () => {
  return (
    <section className="pt-32 pb-20 relative overflow-hidden">
      {/* Subtle gradient background */}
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
              <div>
                <div className="text-2xl font-bold text-foreground">250+</div>
                <div className="text-sm text-muted-foreground">Projects Delivered</div>
              </div>
              <div className="w-px h-10 bg-border" />
              <div>
                <div className="text-2xl font-bold text-foreground">$50M+</div>
                <div className="text-sm text-muted-foreground">Revenue Generated</div>
              </div>
              <div className="w-px h-10 bg-border" />
              <div>
                <div className="text-2xl font-bold text-foreground">98%</div>
                <div className="text-sm text-muted-foreground">Client Satisfaction</div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="bg-secondary rounded-2xl p-4">
              <img src={heroLaptop} alt="Ecommerce website mockup on laptop" width={1024} height={768} className="rounded-xl w-full" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
