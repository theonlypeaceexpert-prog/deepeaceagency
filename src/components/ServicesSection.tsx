import { Globe, Search, Mail, Share2, Users, Video, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const services = [
  { icon: Globe, title: "Website Design", description: "Custom Shopify stores that convert visitors into buyers with stunning UX and blazing speed.", color: "bg-primary/10 text-primary" },
  { icon: Search, title: "SEO Optimization", description: "Data-driven SEO strategies that put your brand on page one and keep it there.", color: "bg-primary/10 text-primary" },
  { icon: Mail, title: "Email Marketing", description: "High-converting email flows that nurture leads and drive repeat purchases.", color: "bg-pink-50 text-pink-500" },
  { icon: Share2, title: "Social Media Marketing", description: "Targeted campaigns that reach your ideal audience and maximize ROAS.", color: "bg-pink-50 text-pink-500" },
  { icon: Users, title: "Social Media Management", description: "Consistent brand voice and engaging content that builds loyal communities.", color: "bg-pink-50 text-pink-500" },
  { icon: Video, title: "Product Video Ads", description: "Scroll-stopping video content that drives clicks and conversions.", color: "bg-pink-50 text-pink-500" },
];

const ServicesSection = () => {
  return (
    <section id="services" className="py-20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-flex px-4 py-1.5 bg-badge text-badge-foreground rounded-full text-sm font-medium mb-4">
            WHAT WE DO
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Services That Drive Real Results</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            End-to-end digital solutions crafted to grow your eCommerce brand from launch to scale.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <div key={service.title} className="bg-card border border-border rounded-xl p-6 hover:shadow-lg transition-shadow">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 ${service.color}`}>
                <service.icon className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">{service.title}</h3>
              <p className="text-muted-foreground text-sm mb-4">{service.description}</p>
              <Link to="/contact" className="inline-flex items-center gap-1 text-primary text-sm font-medium hover:gap-2 transition-all">
                Learn More <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
