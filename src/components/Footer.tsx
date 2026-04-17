import { Instagram, Twitter, Facebook, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import Logo from "./Logo";

const TikTokIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5.8 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1.84-.1z"/>
  </svg>
);

const socials = [
  { Icon: Instagram, href: "https://www.instagram.com/deepeaceagency?igsh=MXNnanluN3o4NmJjaA==", label: "Instagram" },
  { Icon: Twitter, href: "https://x.com/Olas_10", label: "Twitter" },
  { Icon: Facebook, href: "https://www.facebook.com/share/18Eu65iy8N/", label: "Facebook" },
  { Icon: TikTokIcon, href: "https://tiktok.com/@dee.peace0", label: "TikTok" },
];

const Footer = () => {
  return (
    <footer className="bg-footer text-footer-foreground pt-16 pb-8">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-10 mb-12">
          <div>
            <div className="mb-4"><Logo variant="footer" /></div>
            <p className="text-sm text-footer-foreground mb-6">
              We help eCommerce brands grow, scale, and convert with world-class design and marketing.
            </p>
            <div className="flex gap-3">
              {socials.map(({ Icon, href, label }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="w-9 h-9 border border-footer-foreground/20 rounded-lg flex items-center justify-center hover:bg-cta-foreground/5 hover:text-primary transition-colors">
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-cta-foreground mb-4 text-sm tracking-wider">QUICK LINKS</h4>
            <ul className="space-y-3 text-sm">
              {[
                { label: "Home", to: "/" },
                { label: "About Us", to: "/about" },
                { label: "Portfolio", to: "/portfolio" },
                { label: "Pricing", to: "/pricing" },
                { label: "Contact", to: "/contact" },
              ].map((link) => (
                <li key={link.label}><Link to={link.to} className="hover:text-primary transition-colors">{link.label}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-cta-foreground mb-4 text-sm tracking-wider">SERVICES</h4>
            <ul className="space-y-3 text-sm">
              {["Website Design", "SEO Optimization", "Email Marketing", "Social Media", "Video Ads"].map((link) => (
                <li key={link}><Link to="/services" className="hover:text-primary transition-colors">{link}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-cta-foreground mb-4 text-sm tracking-wider">NEWSLETTER</h4>
            <p className="text-sm mb-4">Get the latest eCommerce growth tips delivered to your inbox.</p>
            <div className="flex">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 px-4 py-2.5 bg-cta-foreground/5 border border-footer-foreground/20 rounded-l-lg text-sm text-cta-foreground placeholder:text-footer-foreground/50 focus:outline-none focus:border-primary"
              />
              <button className="px-4 py-2.5 bg-primary text-primary-foreground rounded-r-lg hover:opacity-90 transition-opacity">
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-footer-foreground/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-footer-foreground/60">© 2026 PeaceAgency. All rights reserved.</p>
          <div className="flex gap-6 text-xs text-footer-foreground/60">
            <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
