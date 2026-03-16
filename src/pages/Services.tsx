import Layout from "@/components/Layout";
import Section from "@/components/Section";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { FileText, TrendingUp, Building, CheckCircle, ArrowRight } from "lucide-react";

const serviceCategories = [
  {
    icon: FileText,
    title: "GST Services",
    items: [
      { name: "GST Registration", desc: "End-to-end assistance with new GST registration, amendments and cancellation." },
      { name: "GST Return Filing", desc: "Timely and accurate filing of GSTR-1, GSTR-3B, annual returns and reconciliation." },
      { name: "GST Compliance & Advisory", desc: "Ongoing compliance monitoring, ITC optimization and strategic advisory." },
      { name: "GST Notices & Litigation Support", desc: "Representation and resolution support for GST notices, audits and disputes." },
    ],
  },
  {
    icon: TrendingUp,
    title: "Income Tax Services",
    items: [
      { name: "Income Tax Return Filing", desc: "Accurate ITR filing for individuals, firms, companies and trusts across all categories." },
      { name: "Tax Planning & Advisory", desc: "Strategic tax planning to minimize liability and maximize savings legally." },
      { name: "Scrutiny & Notice Representation", desc: "Expert representation before income tax authorities for scrutiny assessments and notices." },
    ],
  },
  {
    icon: Building,
    title: "Business & Compliance Services",
    items: [
      { name: "Company Registration", desc: "Private limited, OPC and Section 8 company incorporation with complete documentation." },
      { name: "LLP Registration", desc: "Limited Liability Partnership registration and compliance management." },
      { name: "MSME Registration", desc: "Udyam / MSME registration to avail government benefits and schemes." },
      { name: "Professional Tax & Regulatory Compliance", desc: "Professional tax registration, returns and other statutory compliance requirements." },
    ],
  },
];

const Services = () => (
  <Layout>
    <section className="premium-gradient py-20 md:py-28 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 gold-gradient opacity-5 rounded-full -translate-y-1/2 translate-x-1/3" />
      <div className="container-narrow relative z-10">
        <p className="text-accent font-body font-semibold text-sm uppercase tracking-[0.2em] mb-3">Our Services</p>
        <h1 className="text-4xl md:text-5xl font-display font-bold text-primary-foreground max-w-3xl leading-tight mb-6">
          Comprehensive Tax and Compliance Solutions
        </h1>
        <p className="text-primary-foreground/70 font-body text-lg max-w-2xl">
          From GST and income tax to business registration and regulatory compliance — we cover every aspect of your business's financial obligations.
        </p>
      </div>
    </section>

    {serviceCategories.map((cat, idx) => (
      <Section key={cat.title} className={idx % 2 === 1 ? "bg-muted" : ""}>
        <div className="flex items-center gap-4 mb-10">
          <div className="w-14 h-14 rounded-xl bg-accent/10 text-accent flex items-center justify-center">
            <cat.icon className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-2xl md:text-3xl font-display font-bold text-foreground">{cat.title}</h2>
            <div className="w-12 h-1 gold-gradient rounded-full mt-2" />
          </div>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          {cat.items.map((item) => (
            <div key={item.name} className="premium-card p-7 group">
              <div className="flex items-start gap-3 mb-3">
                <CheckCircle className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                <h3 className="font-display font-semibold text-foreground">{item.name}</h3>
              </div>
              <p className="text-muted-foreground font-body text-sm leading-relaxed pl-8">{item.desc}</p>
            </div>
          ))}
        </div>
      </Section>
    ))}

    <Section className="premium-gradient">
      <div className="text-center relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 gold-gradient opacity-5 rounded-full" />
        <div className="relative z-10">
          <h2 className="text-3xl font-display font-bold text-primary-foreground mb-4">Need Help With Your Taxes?</h2>
          <p className="text-primary-foreground/70 font-body max-w-xl mx-auto mb-8">
            Let our experts handle the complexity while you focus on your business.
          </p>
          <Link to="/contact">
            <Button variant="accent" size="lg" className="shadow-lg">Get a Free Consultation <ArrowRight className="w-4 h-4 ml-1" /></Button>
          </Link>
        </div>
      </div>
    </Section>
  </Layout>
);

export default Services;
