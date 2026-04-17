import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const CTASection = () => {
  return (
    <section className="py-20">
      <div className="container mx-auto px-6">
        <div className="bg-cta rounded-2xl px-8 py-16 md:px-16 md:py-20 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-cta-foreground mb-2">
            Ready to Scale Your
          </h2>
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-6">
            eCommerce Brand?
          </h2>
          <p className="text-footer-foreground max-w-xl mx-auto mb-8">
            Join 100+ brands that trust DeePeace Agency to drive growth, increase conversions, and maximize revenue.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/contact" className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground font-medium rounded-lg hover:opacity-90 transition-opacity">
              Start Your Project <ArrowRight className="w-4 h-4" />
            </Link>
            <Link to="/portfolio" className="inline-flex items-center gap-2 px-6 py-3 border border-footer-foreground/30 text-cta-foreground font-medium rounded-lg hover:bg-cta-foreground/5 transition-colors">
              View Our Work
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
