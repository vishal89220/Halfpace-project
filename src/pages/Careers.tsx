import Layout from "@/components/Layout";
import Section from "@/components/Section";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Briefcase, BookOpen, Users, Send } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

const openPositions = [
  { title: "Junior Accountant", type: "Full-time", location: "Mumbai", desc: "Assist with bookkeeping, GST return preparation and client coordination." },
  { title: "Tax Associate", type: "Full-time", location: "Mumbai", desc: "Handle income tax filings, tax planning and client advisory under senior guidance." },
  { title: "Compliance Executive", type: "Full-time", location: "Mumbai", desc: "Manage regulatory compliance, company filings and MSME registrations." },
];

const Careers = () => {
  const { toast } = useToast();
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      toast({ title: "Application Received!", description: "Thank you for your interest. We'll get back to you shortly." });
      setSubmitting(false);
      (e.target as HTMLFormElement).reset();
    }, 1000);
  };

  return (
    <Layout>
      <section className="bg-primary py-20 md:py-28">
        <div className="container-narrow">
          <p className="text-accent font-display font-semibold text-sm uppercase tracking-widest mb-3">Careers</p>
          <h1 className="text-4xl md:text-5xl font-display font-bold text-primary-foreground max-w-3xl leading-tight mb-6">
            Build Your Career in Tax & Compliance
          </h1>
          <p className="text-primary-foreground/80 font-body text-lg max-w-2xl">
            Join a team that values learning, integrity and professional growth.
          </p>
        </div>
      </section>

      {/* Culture */}
      <Section>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { icon: Users, title: "Collaborative Culture", desc: "Work alongside experienced professionals in a supportive and team-oriented environment." },
            { icon: BookOpen, title: "Learning & Growth", desc: "Continuous training, mentorship and exposure to diverse client engagements." },
            { icon: Briefcase, title: "Meaningful Work", desc: "Help real businesses navigate complex regulations and achieve compliance." },
          ].map((item) => (
            <div key={item.title} className="bg-card rounded-xl p-8 border border-border text-center">
              <div className="w-12 h-12 rounded-lg bg-accent/10 text-accent flex items-center justify-center mb-5 mx-auto">
                <item.icon className="w-6 h-6" />
              </div>
              <h3 className="font-display font-semibold text-foreground mb-2">{item.title}</h3>
              <p className="text-muted-foreground font-body text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Open Positions */}
      <Section className="bg-muted">
        <div className="text-center mb-14">
          <p className="text-accent font-display font-semibold text-sm uppercase tracking-widest mb-3">Opportunities</p>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground">Open Positions</h2>
        </div>
        <div className="space-y-6 max-w-3xl mx-auto">
          {openPositions.map((pos) => (
            <div key={pos.title} className="bg-card rounded-xl p-7 border border-border">
              <div className="flex flex-wrap items-start justify-between gap-4 mb-3">
                <div>
                  <h3 className="font-display font-semibold text-lg text-foreground">{pos.title}</h3>
                  <p className="text-muted-foreground text-sm">{pos.type} · {pos.location}</p>
                </div>
              </div>
              <p className="text-muted-foreground font-body text-sm leading-relaxed">{pos.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Apply Form */}
      <Section>
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-display font-bold text-foreground mb-3">Apply Now</h2>
            <p className="text-muted-foreground font-body">Submit your details and we'll reach out if there's a match.</p>
          </div>
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid sm:grid-cols-2 gap-5">
              <Input placeholder="Full Name" required />
              <Input type="email" placeholder="Email Address" required />
            </div>
            <Input placeholder="Phone Number" required />
            <Input placeholder="Position Applying For" required />
            <Input placeholder="Resume Link (Google Drive / Dropbox)" />
            <Textarea placeholder="Tell us about yourself..." rows={4} />
            <Button type="submit" variant="accent" size="lg" className="w-full" disabled={submitting}>
              <Send className="w-4 h-4" /> {submitting ? "Submitting..." : "Submit Application"}
            </Button>
          </form>
        </div>
      </Section>
    </Layout>
  );
};

export default Careers;
