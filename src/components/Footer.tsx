import { Phone, Mail, MapPin, Eye } from "lucide-react";
import { useEffect, useState } from "react";
import spbLogo from "@/assets/spb-logo.png";

const quickLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

const Footer = () => {
  const [views, setViews] = useState(0);

  useEffect(() => {
    const key = "spb_view_count";
    const count = parseInt(localStorage.getItem(key) || "0", 10) + 1;
    localStorage.setItem(key, String(count));
    setViews(count);
  }, []);

  return (
    <footer className="bg-card border-t border-border py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <img src={spbLogo} alt="SPB Logo" className="h-10 w-10 object-contain" />
              <span className="font-heading text-sm font-bold text-foreground tracking-wider whitespace-pre-line">
                SPB Electrical & Mechanical Works\n\n\n\n\n\n
              </span>
            </div>
            <p className="text-muted-foreground text-sm font-subheading">
              Where Safety Meets Efficiency — Illuminating Your World
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading text-xs font-semibold text-foreground tracking-wider mb-3">Quick Links</h4>
            <div className="space-y-2">
              {quickLinks.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  className="block text-muted-foreground text-sm hover:text-primary transition-colors font-subheading"
                >
                  {l.label}
                </a>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading text-xs font-semibold text-foreground tracking-wider mb-3">Contact Info</h4>
            <div className="space-y-2 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-primary" />
                <a href="tel:+919515276581" className="hover:text-primary transition-colors">+91 9515276581</a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-primary" />
                <a href="mailto:spbelectric.1425@gmail.com" className="hover:text-primary transition-colors">spbelectric.1425@gmail.com</a>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                <span>Hassan, Karnataka – 573201</span>
              </div>
            </div>
          </div>
        </div>

        <div className="electric-line w-full mb-6" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-muted-foreground text-sm font-subheading">
            © 2026 SPB Electrical and Mechanical Works. All Rights Reserved.
          </p>
          <div className="flex items-center gap-1.5 text-muted-foreground text-sm font-subheading">
            <Eye className="h-4 w-4 text-primary" />
            <span>{views.toLocaleString()} views</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
