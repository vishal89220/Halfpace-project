import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";

const Footer = () => {
  return (
    <footer className="premium-gradient text-primary-foreground">
      <div className="container-narrow section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-display font-bold mb-4">
              HalfPace<span className="text-gold-gradient">.</span>
            </h3>
            <p className="text-primary-foreground/60 font-body text-sm leading-relaxed mb-5">
              Your Trusted Partner in Tax and Compliance.
            </p>
            <div className="flex gap-3">
              <a href="https://wa.me/919987600927" target="_blank" rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-primary-foreground/8 flex items-center justify-center hover:bg-accent hover:text-accent-foreground transition-all duration-200">
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-body font-semibold mb-5 text-xs uppercase tracking-[0.2em] text-primary-foreground/40">Quick Links</h4>
            <ul className="space-y-3">
              {[
                { label: "Home", path: "/" },
                { label: "About Us", path: "/about" },
                { label: "Services", path: "/services" },
                { label: "Careers", path: "/careers" },
                { label: "Blog / Insights", path: "/blog" },
                { label: "Contact Us", path: "/contact" },
              ].map((link) => (
                <li key={link.path}>
                  <Link to={link.path} className="text-sm text-primary-foreground/60 hover:text-accent transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-body font-semibold mb-5 text-xs uppercase tracking-[0.2em] text-primary-foreground/40">Services</h4>
            <ul className="space-y-3">
              {["GST Registration & Filing", "Income Tax Returns", "Tax Planning & Advisory", "Company & LLP Registration", "MSME Registration", "Compliance Services"].map((s) => (
                <li key={s}>
                  <Link to="/services" className="text-sm text-primary-foreground/60 hover:text-accent transition-colors">
                    {s}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-body font-semibold mb-5 text-xs uppercase tracking-[0.2em] text-primary-foreground/40">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-2.5 text-sm text-primary-foreground/60">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-accent" />
                <span>C-1/15, Shri Triveni CHS, 60 Feet Road, Vasai (W), Palghar - 401202</span>
              </li>
              <li>
                <a href="tel:+919987600927" className="flex items-center gap-2.5 text-sm text-primary-foreground/60 hover:text-accent transition-colors">
                  <Phone className="w-4 h-4 shrink-0 text-accent" /> +91 99876 00927
                </a>
              </li>
              <li>
                <a href="mailto:ikaclients@gmail.com" className="flex items-center gap-2.5 text-sm text-primary-foreground/60 hover:text-accent transition-colors">
                  <Mail className="w-4 h-4 shrink-0 text-accent" /> ikaclients@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-primary-foreground/8 text-center text-sm text-primary-foreground/40">
          © {new Date().getFullYear()} HalfPace Tax Consultants. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
