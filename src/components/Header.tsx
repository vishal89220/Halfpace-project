import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Phone, Mail, MessageCircle, Menu, X } from "lucide-react";

const navLinks = [
  { label: "Home", path: "/" },
  { label: "About Us", path: "/about" },
  { label: "Services", path: "/services" },
  { label: "Careers", path: "/careers" },
  { label: "Blog / Insights", path: "/blog" },
  { label: "Contact Us", path: "/contact" },
];

const TopBar = () => (
  <div className="premium-gradient text-primary-foreground">
    <div className="container-narrow flex items-center justify-between py-2.5 text-sm">
      <div className="hidden sm:flex items-center gap-6">
        <a href="tel:+919987600927" className="flex items-center gap-1.5 hover:text-accent transition-colors">
          <Phone className="w-3.5 h-3.5" /> +91 99876 00927
        </a>
        <a href="mailto:ikaclients@gmail.com" className="flex items-center gap-1.5 hover:text-accent transition-colors">
          <Mail className="w-3.5 h-3.5" /> ikaclients@gmail.com
        </a>
      </div>
      <div className="flex items-center gap-3 ml-auto">
        <a href="https://wa.me/919987600927" target="_blank" rel="noopener noreferrer"
          className="flex items-center gap-1.5 hover:text-accent transition-colors">
          <MessageCircle className="w-3.5 h-3.5" /> WhatsApp
        </a>
        <Link to="/contact">
          <Button variant="accent" size="sm" className="font-semibold">Book Consultation</Button>
        </Link>
      </div>
    </div>
  </div>
);

const Header = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  return (
    <header className="sticky top-0 z-50">
      <TopBar />
      <nav className="bg-card/95 backdrop-blur-lg border-b border-border/60">
        <div className="container-narrow flex items-center justify-between h-[4.5rem]">
          <Link to="/" className="font-display text-2xl font-bold text-primary tracking-tight">
            HalfPace<span className="text-gold-gradient">.</span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-0.5">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  location.pathname === link.path
                    ? "text-accent bg-accent/8"
                    : "text-foreground/70 hover:text-accent hover:bg-accent/5"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <button
            className="lg:hidden p-2 text-foreground"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile nav */}
        {mobileOpen && (
          <div className="lg:hidden bg-card border-t border-border/60">
            <div className="container-narrow py-4 flex flex-col gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setMobileOpen(false)}
                  className={`px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                    location.pathname === link.path
                      ? "text-accent bg-accent/8"
                      : "text-foreground/70 hover:text-accent"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;
