import Layout from "@/components/Layout";
import Section from "@/components/Section";
import { Shield, Eye, Heart, Users, Award, Target } from "lucide-react";

const values = [
  { icon: Shield, title: "Integrity", desc: "We uphold the highest ethical standards in every engagement." },
  { icon: Award, title: "Professionalism", desc: "Expert guidance backed by deep domain knowledge and experience." },
  { icon: Eye, title: "Transparency", desc: "Clear communication and honest advice, always." },
  { icon: Heart, title: "Client Commitment", desc: "Your success is our success. We go the extra mile for every client." },
];

const About = () => (
  <Layout>
    {/* Hero */}
    <section className="premium-gradient py-20 md:py-28 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 gold-gradient opacity-5 rounded-full -translate-y-1/2 translate-x-1/3" />
      <div className="container-narrow relative z-10">
        <p className="text-accent font-body font-semibold text-sm uppercase tracking-[0.2em] mb-3">About Us</p>
        <h1 className="text-4xl md:text-5xl font-display font-bold text-primary-foreground max-w-3xl leading-tight">
          Simplifying Complex Tax Laws for Businesses Since 2014
        </h1>
      </div>
    </section>

    {/* About */}
    <Section>
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="text-3xl font-display font-bold text-foreground mb-6">About HalfPace</h2>
          <p className="text-muted-foreground font-body leading-relaxed mb-4">
            HalfPace Tax Consultants was founded with a simple yet powerful mission — to make taxation and compliance accessible and stress-free for businesses of every size.
          </p>
          <p className="text-muted-foreground font-body leading-relaxed mb-4">
            Based in Mumbai, we serve startups, small and medium businesses, traders and professionals across India. Our team of experienced tax professionals brings together deep technical expertise with a practical, business-first approach.
          </p>
          <p className="text-muted-foreground font-body leading-relaxed">
            From GST registration and return filing to income tax planning and company formation, we handle the complexity so you can focus on growing your business.
          </p>
        </div>
        <div className="premium-card p-8 md:p-10">
          <div className="flex items-center gap-4 mb-8 pb-8 border-b border-border">
            <div className="w-14 h-14 rounded-xl bg-accent/10 text-accent flex items-center justify-center">
              <Users className="w-7 h-7" />
            </div>
            <div>
              <p className="font-display font-bold text-3xl text-foreground">500+</p>
              <p className="text-muted-foreground text-sm">Businesses Served</p>
            </div>
          </div>
          <div className="flex items-center gap-4 mb-8 pb-8 border-b border-border">
            <div className="w-14 h-14 rounded-xl bg-accent/10 text-accent flex items-center justify-center">
              <Target className="w-7 h-7" />
            </div>
            <div>
              <p className="font-display font-bold text-3xl text-foreground">10+</p>
              <p className="text-muted-foreground text-sm">Years of Experience</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-xl bg-accent/10 text-accent flex items-center justify-center">
              <Award className="w-7 h-7" />
            </div>
            <div>
              <p className="font-display font-bold text-3xl text-foreground">99%</p>
              <p className="text-muted-foreground text-sm">Client Satisfaction Rate</p>
            </div>
          </div>
        </div>
      </div>
    </Section>

    {/* Founder */}
    <Section className="bg-muted">
      <div className="max-w-3xl">
        <p className="text-accent font-body font-semibold text-sm uppercase tracking-[0.2em] mb-3">Leadership</p>
        <h2 className="text-3xl font-display font-bold text-foreground mb-6">Meet Our Founder</h2>
        <div className="w-16 h-1 gold-gradient rounded-full mb-8" />
        <p className="text-muted-foreground font-body leading-relaxed mb-4">
          HalfPace was founded by a seasoned tax professional with over 15 years of experience in direct and indirect taxation, compliance and business advisory.
        </p>
        <p className="text-muted-foreground font-body leading-relaxed">
          Driven by the belief that no business should struggle with tax compliance, our founder built HalfPace to bridge the gap between complex tax regulations and practical, actionable guidance for growing businesses.
        </p>
      </div>
    </Section>

    {/* Vision & Mission */}
    <Section>
      <div className="grid md:grid-cols-2 gap-8">
        <div className="premium-gradient rounded-2xl p-8 md:p-10 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 gold-gradient opacity-10 rounded-full -translate-y-1/2 translate-x-1/2" />
          <h3 className="font-display font-bold text-xl text-primary-foreground mb-4">Our Vision</h3>
          <p className="text-primary-foreground/70 font-body leading-relaxed">
            To become the most trusted tax consultancy partner for small and medium businesses across India, known for transparency, accuracy and unwavering commitment to our clients' success.
          </p>
        </div>
        <div className="premium-gradient rounded-2xl p-8 md:p-10 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 gold-gradient opacity-10 rounded-full -translate-y-1/2 translate-x-1/2" />
          <h3 className="font-display font-bold text-xl text-primary-foreground mb-4">Our Mission</h3>
          <p className="text-primary-foreground/70 font-body leading-relaxed">
            To simplify taxation and compliance for businesses of every size, enabling them to operate with confidence, stay compliant and grow without worry.
          </p>
        </div>
      </div>
    </Section>

    {/* Core Values */}
    <Section className="bg-muted">
      <div className="text-center mb-16">
        <p className="text-accent font-body font-semibold text-sm uppercase tracking-[0.2em] mb-3">Our Foundation</p>
        <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground">Core Values</h2>
        <div className="w-16 h-1 gold-gradient rounded-full mx-auto mt-5" />
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {values.map((v) => (
          <div key={v.title} className="premium-card p-8 text-center group">
            <div className="w-14 h-14 rounded-xl bg-accent/10 text-accent flex items-center justify-center mb-6 mx-auto group-hover:gold-gradient group-hover:text-accent-foreground transition-all duration-300">
              <v.icon className="w-6 h-6" />
            </div>
            <h3 className="font-display font-semibold text-foreground mb-2">{v.title}</h3>
            <p className="text-muted-foreground font-body text-sm leading-relaxed">{v.desc}</p>
          </div>
        ))}
      </div>
    </Section>
  </Layout>
);

export default About;
