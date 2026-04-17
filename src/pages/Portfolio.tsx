import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PortfolioSection from "@/components/PortfolioSection";
import CTASection from "@/components/CTASection";

const Portfolio = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <div className="pt-24">
      <PortfolioSection />
      <CTASection />
    </div>
    <Footer />
  </div>
);

export default Portfolio;
