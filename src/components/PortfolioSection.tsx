import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import portfolio1 from "@/assets/portfolio-1.jpg";
import portfolio2 from "@/assets/portfolio-2.jpg";
import portfolio3 from "@/assets/portfolio-3.jpg";

const projects = [
  { image: portfolio1, category: "ECOMMERCE", title: "Luxe Fashion Co.", description: "340% increase in online revenue within 6 months." },
  { image: portfolio2, category: "BRANDING", title: "Glow Skincare", description: "Complete brand redesign resulting in 2x conversion rate." },
  { image: portfolio3, category: "ECOMMERCE", title: "Casa Living", description: "Shopify migration that boosted site speed by 65%." },
];

const PortfolioSection = () => {
  return (
    <section id="portfolio" className="py-20 bg-secondary/50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-flex px-4 py-1.5 bg-badge text-badge-foreground rounded-full text-sm font-medium mb-4">
            OUR WORK
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Featured Projects</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Real results for real brands. See how we've helped eCommerce businesses transform their digital presence.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <div key={project.title} className="bg-card rounded-xl overflow-hidden border border-border hover:shadow-lg transition-shadow">
              <img src={project.image} alt={project.title} loading="lazy" width={800} height={600} className="w-full h-56 object-cover" />
              <div className="p-6">
                <span className="text-xs font-semibold text-primary tracking-wider">{project.category}</span>
                <h3 className="text-lg font-semibold text-foreground mt-1">{project.title}</h3>
                <p className="text-muted-foreground text-sm mt-2">{project.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link to="/contact" className="inline-flex items-center gap-2 px-6 py-3 border border-border text-foreground font-medium rounded-lg hover:bg-card transition-colors">
            View All Projects <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default PortfolioSection;
