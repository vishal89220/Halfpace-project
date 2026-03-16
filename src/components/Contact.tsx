import Layout from "@/components/Layout";
import Section from "@/components/Section";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Phone, Mail, MapPin, MessageCircle, Send, Clock } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

const Contact = () => {
  const { toast } = useToast();
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      toast({ title: "Message Sent!", description: "Thank you for reaching out. We'll respond within 24 hours." });
      setSubmitting(false);
      (e.target as HTMLFormElement).reset();
    }, 1000);
  };

  return (
    <Layout>
      <section className="bg-primary py-20 md:py-28">
        <div className="container-narrow">
          <p className="text-accent font-display font-semibold text-sm uppercase tracking-widest mb-3">Contact Us</p>
          <h1 className="text-4xl md:text-5xl font-display font-bold text-primary-foreground max-w-3xl leading-tight">
            Let's Talk About Your Tax Needs
          </h1>
        </div>
      </section>

      <Section>
        <div className="grid lg:grid-cols-5 gap-12">
          {/* Contact Info */}
          <div className="lg:col-span-2 space-y-8">
            <div>
              <h2 className="text-2xl font-display font-bold text-foreground mb-6">Get In Touch</h2>
              <p className="text-muted-foreground font-body leading-relaxed mb-8">
                Have a question or need expert advice? Reach out to us and our team will get back to you within 24 hours.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-accent/10 text-accent flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-display font-semibold text-sm text-foreground mb-1">Office Address</p>
                  <p className="text-muted-foreground text-sm">C-1/15, Shri Triveni CHS, 60 Feet Road, Vasai (W), Palghar - 401202</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-accent/10 text-accent flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-display font-semibold text-sm text-foreground mb-1">Phone</p>
                  <a href="tel:+919987600927" className="text-muted-foreground text-sm hover:text-accent transition-colors">+91 99876 00927</a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-accent/10 text-accent flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-display font-semibold text-sm text-foreground mb-1">Email</p>
                  <a href="mailto:ikaclients@gmail.com" className="text-muted-foreground text-sm hover:text-accent transition-colors">ikaclients@gmail.com</a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-accent/10 text-accent flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-display font-semibold text-sm text-foreground mb-1">Working Hours</p>
                  <p className="text-muted-foreground text-sm">Mon – Sat: 10:00 AM – 7:00 PM</p>
                </div>
              </div>
            </div>

            <a
              href="https://wa.me/919987600927"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button variant="accent" size="lg" className="w-full mt-4">
                <MessageCircle className="w-5 h-5" /> Chat on WhatsApp
              </Button>
            </a>
          </div>

          {/* Form */}
          <div className="lg:col-span-3">
            <div className="bg-card rounded-xl p-8 md:p-10 border border-border">
              <h3 className="font-display font-bold text-xl text-foreground mb-6">Send Us a Message</h3>
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <Input placeholder="Full Name" required />
                  <Input type="email" placeholder="Email Address" required />
                </div>
                <div className="grid sm:grid-cols-2 gap-5">
                  <Input placeholder="Phone Number" required />
                  <Input placeholder="Subject" required />
                </div>
                <Textarea placeholder="How can we help you?" rows={5} required />
                <Button type="submit" variant="accent" size="lg" className="w-full" disabled={submitting}>
                  <Send className="w-4 h-4" /> {submitting ? "Sending..." : "Send Message"}
                </Button>
              </form>
            </div>
          </div>
        </div>
      </Section>

      {/* Map */}
      <section className="pb-0">
        <iframe
          title="HalfPace Office Location"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3769.7!2d72.835!3d19.136!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTnCsDA4JzA5LjYiTiA3MsKwNTAnMDYuMCJF!5e0!3m2!1sen!2sin!4v1"
          className="w-full h-[400px] border-0"
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </section>
    </Layout>
  );
};

export default Contact;
