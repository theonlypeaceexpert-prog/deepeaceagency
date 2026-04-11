import { useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="container mx-auto px-6 flex items-center justify-between h-16">
        <a href="#" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-primary-foreground font-bold text-sm">P</div>
          <span className="text-lg font-semibold text-foreground">Peace<span className="text-primary">Agency</span></span>
        </a>

        <div className="hidden md:flex items-center gap-8">
          <a href="#" className="text-sm font-medium text-primary border-b-2 border-primary pb-0.5">Home</a>
          <a href="#about" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">About</a>
          <div className="relative group">
            <button className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1">
              Services <ChevronDown className="w-3.5 h-3.5" />
            </button>
          </div>
          <a href="#portfolio" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Portfolio</a>
          <a href="#process" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Experience</a>
          <a href="#pricing" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Pricing</a>
          <a href="#contact" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Contact</a>
        </div>

        <a href="#contact" className="hidden md:inline-flex px-5 py-2.5 bg-primary text-primary-foreground text-sm font-medium rounded-full hover:opacity-90 transition-opacity">
          Get Started
        </a>

        <button className="md:hidden text-foreground" onClick={() => setMobileOpen(!mobileOpen)}>
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-background border-t border-border px-6 py-4 space-y-3">
          <a href="#" className="block text-sm font-medium text-primary">Home</a>
          <a href="#about" className="block text-sm font-medium text-muted-foreground">About</a>
          <a href="#services" className="block text-sm font-medium text-muted-foreground">Services</a>
          <a href="#portfolio" className="block text-sm font-medium text-muted-foreground">Portfolio</a>
          <a href="#process" className="block text-sm font-medium text-muted-foreground">Experience</a>
          <a href="#pricing" className="block text-sm font-medium text-muted-foreground">Pricing</a>
          <a href="#contact" className="block text-sm font-medium text-muted-foreground">Contact</a>
          <a href="#contact" className="inline-flex px-5 py-2.5 bg-primary text-primary-foreground text-sm font-medium rounded-full">Get Started</a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
