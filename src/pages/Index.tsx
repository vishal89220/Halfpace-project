import Layout from "@/components/Layout";
import Section from "@/components/Section";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Shield, Users, TrendingUp, FileText, CheckCircle, Star, ArrowRight, Phone, Mail, MessageCircle } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

const services = [
  { icon: FileText, title: "GST Services", desc: "Registration, return filing, compliance advisory and litigation support for all your GST needs." },
  { icon: TrendingUp, title: "Income Tax", desc: "ITR filing, tax planning, advisory and representation for scrutiny and notices." },
  { icon: Shield, title: "Business & Compliance", desc: "Company registration, LLP, MSME registration and regulatory compliance services." },
];

const whyUs = [
  "10+ years of experience in taxation",
  "Trusted by 500+ businesses across Mumbai",
  "Dedicated relationship managers",
  "Transparent pricing with no hidden costs",
  "Proactive compliance reminders",
  "Quick turnaround on all filings",
];

const testimonials = [
  { name: "Rajesh Mehta", role: "Director, Mehta Traders", text: "HalfPace has been instrumental in keeping our GST compliance on track. Their proactive approach saved us from multiple notices." },
  { name: "Priya Sharma", role: "Founder, TechStart Solutions", text: "From company registration to tax planning, they've handled everything seamlessly. Highly recommended for startups." },
  { name: "Amit Patel", role: "CA, Patel & Associates", text: "Professional, responsive and deeply knowledgeable. HalfPace is our go-to for complex tax matters." },
];

const Index = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="relative min-h-[620px] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroBg} alt="Mumbai skyline" className="w-full h-full object-cover" />
          <div className="absolute inset-0 premium-gradient opacity-90" />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/40 to-transparent" />
        </div>
        <div className="container-narrow relative z-10 py-28 md:py-36">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-accent/30 bg-accent/10 text-accent text-sm font-medium mb-6">
              <span className="w-2 h-2 rounded-full gold-gradient" />
              Trusted Tax Consultancy
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-[3.5rem] font-display font-bold text-primary-foreground leading-[1.15] mb-6">
              Simplifying Taxes <br className="hidden md:block" />
              <span className="text-gold-gradient">and Compliance</span> for Businesses.
            </h1>
            <p className="text-lg md:text-xl text-primary-foreground/75 font-body mb-10 leading-relaxed max-w-lg">
              HalfPace helps businesses navigate GST, Income Tax and regulatory compliance with confidence and clarity.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/contact">
                <Button variant="accent" size="lg" className="shadow-lg">Book Consultation</Button>
              </Link>
              <Link to="/services">
                <Button variant="outline-light" size="lg">Explore Services</Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <Section>
        <div className="text-center mb-16">
          <p className="text-accent font-body font-semibold text-sm uppercase tracking-[0.2em] mb-3">Our Services</p>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground">What We Do Best</h2>
          <div className="w-16 h-1 gold-gradient rounded-full mx-auto mt-5" />
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((s) => (
            <div key={s.title} className="premium-card p-8 group">
              <div className="w-14 h-14 rounded-xl bg-accent/10 text-accent flex items-center justify-center mb-6 group-hover:gold-gradient group-hover:text-accent-foreground transition-all duration-300">
                <s.icon className="w-6 h-6" />
              </div>
              <h3 className="font-display font-semibold text-lg mb-3 text-foreground">{s.title}</h3>
              <p className="text-muted-foreground font-body text-sm leading-relaxed mb-5">{s.desc}</p>
              <Link to="/services" className="text-accent text-sm font-medium inline-flex items-center gap-1.5 hover:gap-2.5 transition-all">
                Learn More <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          ))}
        </div>
      </Section>

      {/* Why Choose Us */}
      <Section className="bg-muted">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-accent font-body font-semibold text-sm uppercase tracking-[0.2em] mb-3">Why Choose Us</p>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-6">
              Trusted by Growing Businesses Across Mumbai
            </h2>
            <p className="text-muted-foreground font-body leading-relaxed mb-8">
              With a decade of experience and a client-first approach, we ensure your business stays compliant while you focus on growth.
            </p>
            <Link to="/about">
              <Button variant="default" size="lg">About Our Firm <ArrowRight className="w-4 h-4 ml-1" /></Button>
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            {whyUs.map((item) => (
              <div key={item} className="flex items-start gap-3 premium-card p-5">
                <CheckCircle className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                <span className="text-sm font-body text-foreground">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Mission & Vision */}
      <Section>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="premium-gradient rounded-2xl p-8 md:p-10 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 gold-gradient opacity-10 rounded-full -translate-y-1/2 translate-x-1/2" />
            <h3 className="font-display font-bold text-xl text-primary-foreground mb-4">Our Mission</h3>
            <p className="text-primary-foreground/75 font-body leading-relaxed">
              To simplify taxation and compliance for businesses of every size, enabling them to operate with confidence, stay compliant and grow without worry.
            </p>
          </div>
          <div className="premium-card p-8 md:p-10 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 rounded-full -translate-y-1/2 translate-x-1/2" />
            <h3 className="font-display font-bold text-xl text-foreground mb-4">Our Vision</h3>
            <p className="text-muted-foreground font-body leading-relaxed">
              To become the most trusted tax consultancy partner for small and medium businesses across India, known for transparency, accuracy and unwavering commitment to our clients' success.
            </p>
          </div>
        </div>
      </Section>

      {/* Testimonials */}
      <Section className="bg-muted">
        <div className="text-center mb-16">
          <p className="text-accent font-body font-semibold text-sm uppercase tracking-[0.2em] mb-3">Testimonials</p>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground">What Our Clients Say</h2>
          <div className="w-16 h-1 gold-gradient rounded-full mx-auto mt-5" />
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t) => (
            <div key={t.name} className="premium-card p-8">
              <div className="flex gap-1 mb-5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-accent text-accent" />
                ))}
              </div>
              <p className="text-muted-foreground font-body text-sm leading-relaxed mb-6 italic">"{t.text}"</p>
              <div className="border-t border-border pt-4">
                <p className="font-display font-semibold text-sm text-foreground">{t.name}</p>
                <p className="text-muted-foreground text-xs">{t.role}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Quick Contact */}
      <Section>
        <div className="premium-gradient rounded-2xl p-8 md:p-14 text-center relative overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 gold-gradient opacity-5 rounded-full -translate-y-1/2" />
          <div className="relative z-10">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-primary-foreground mb-4">Ready to Get Started?</h2>
            <p className="text-primary-foreground/70 font-body max-w-xl mx-auto mb-8">
              Get in touch with our experts for a free consultation. We're here to help your business stay compliant and tax-efficient.
            </p>
            <div className="flex flex-wrap justify-center gap-4 mb-8">
              <Link to="/contact">
                <Button variant="accent" size="lg" className="shadow-lg">Contact Us</Button>
              </Link>
              <a href="https://wa.me/919987600927" target="_blank" rel="noopener noreferrer">
                <Button variant="outline-light" size="lg">
                  <MessageCircle className="w-5 h-5" /> WhatsApp Us
                </Button>
              </a>
            </div>
            <div className="flex flex-wrap justify-center gap-6 text-primary-foreground/60 text-sm">
              <a href="tel:+919987600927" className="flex items-center gap-2 hover:text-accent transition-colors">
                <Phone className="w-4 h-4" /> +91 99876 00927
              </a>
              <a href="mailto:ikaclients@gmail.com" className="flex items-center gap-2 hover:text-accent transition-colors">
                <Mail className="w-4 h-4" /> ikaclients@gmail.com
              </a>
            </div>
          </div>
        </div>
      </Section>
    </Layout>
  );
};

export default Index;
