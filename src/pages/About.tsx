import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import StatsSection from "@/components/StatsSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import CTASection from "@/components/CTASection";

const About = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <section className="pt-32 pb-16">
        <div className="container mx-auto px-6 max-w-4xl">
          <div className="inline-flex px-4 py-1.5 bg-badge text-badge-foreground rounded-full text-sm font-medium mb-4">ABOUT US</div>
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">We're a growth partner for ambitious eCommerce brands</h1>
          <p className="text-lg text-muted-foreground mb-4">
            DeePeace Agency was founded with one mission — to help eCommerce brands grow, scale, and convert. We blend world-class design with data-driven marketing to deliver real results.
          </p>
          <p className="text-lg text-muted-foreground">
            Our team of strategists, designers, and marketers works as an extension of yours, focused on the metrics that matter: revenue, retention, and ROI.
          </p>
        </div>
      </section>
      <StatsSection />
      <TestimonialsSection />
      <CTASection />
      <Footer />
    </div>
  );
};

export default About;
