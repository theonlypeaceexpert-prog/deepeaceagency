import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Check, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const plans = [
  {
    name: "Starter",
    price: "$1,499",
    description: "Perfect for new brands launching their first store.",
    features: ["Shopify store setup", "Up to 10 products", "Basic SEO setup", "Mobile optimization", "30 days support"],
  },
  {
    name: "Growth",
    price: "$3,999",
    description: "For brands ready to scale revenue and conversions.",
    features: ["Custom Shopify design", "Unlimited products", "Advanced SEO", "Email marketing flows", "Social media ads", "90 days support"],
    featured: true,
  },
  {
    name: "Scale",
    price: "Custom",
    description: "Full-service partnership for established brands.",
    features: ["Everything in Growth", "Dedicated growth strategist", "Conversion optimization", "Video ad production", "Monthly reporting", "Ongoing support"],
  },
];

const Pricing = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <section className="pt-32 pb-20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <div className="inline-flex px-4 py-1.5 bg-badge text-badge-foreground rounded-full text-sm font-medium mb-4">PRICING</div>
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Simple, transparent pricing</h1>
          <p className="text-muted-foreground">Choose the plan that fits your brand's growth stage.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-2xl p-8 border ${plan.featured ? "bg-primary text-primary-foreground border-primary shadow-lg" : "bg-card border-border"}`}
            >
              <h3 className={`text-xl font-semibold mb-2 ${plan.featured ? "" : "text-foreground"}`}>{plan.name}</h3>
              <div className={`text-4xl font-bold mb-2 ${plan.featured ? "" : "text-foreground"}`}>{plan.price}</div>
              <p className={`text-sm mb-6 ${plan.featured ? "opacity-90" : "text-muted-foreground"}`}>{plan.description}</p>
              <ul className="space-y-3 mb-8">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm">
                    <Check className="w-4 h-4 mt-0.5 shrink-0" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <Link
                to="/contact"
                className={`inline-flex items-center gap-2 w-full justify-center px-5 py-3 rounded-lg font-medium transition-opacity ${
                  plan.featured ? "bg-primary-foreground text-primary hover:opacity-90" : "bg-primary text-primary-foreground hover:opacity-90"
                }`}
              >
                Get Started <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
    <Footer />
  </div>
);

export default Pricing;
