import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ServicesSection from "@/components/ServicesSection";
import ProcessSection from "@/components/ProcessSection";
import CTASection from "@/components/CTASection";

const Services = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <div className="pt-24">
      <ServicesSection />
      <ProcessSection />
      <CTASection />
    </div>
    <Footer />
  </div>
);

export default Services;
