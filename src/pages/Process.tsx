import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProcessSection from "@/components/ProcessSection";
import FAQSection from "@/components/FAQSection";
import CTASection from "@/components/CTASection";

const Process = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <div className="pt-24">
      <ProcessSection />
      <FAQSection />
      <CTASection />
    </div>
    <Footer />
  </div>
);

export default Process;
