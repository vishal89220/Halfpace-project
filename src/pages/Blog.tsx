import Layout from "@/components/Layout";
import Section from "@/components/Section";
import { Calendar, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const posts = [
  {
    slug: "gst-updates-2025",
    title: "Key GST Updates for FY 2025-26: What Businesses Need to Know",
    excerpt: "Stay ahead of the latest GST changes including rate revisions, ITC rules and compliance deadlines for the new financial year.",
    category: "GST Updates",
    date: "March 10, 2026",
  },
  {
    slug: "income-tax-slab-changes",
    title: "Income Tax Slab Changes: Impact on Salaried Professionals",
    excerpt: "A comprehensive breakdown of the revised income tax slabs and how they affect your take-home salary and tax planning strategy.",
    category: "Income Tax",
    date: "February 25, 2026",
  },
  {
    slug: "msme-registration-benefits",
    title: "MSME Registration: Benefits and Step-by-Step Process",
    excerpt: "Everything you need to know about Udyam registration — eligibility, benefits, documentation and the online process.",
    category: "Compliance Tips",
    date: "February 15, 2026",
  },
  {
    slug: "tax-deadlines-2026",
    title: "Important Tax Deadlines for 2026: A Complete Calendar",
    excerpt: "Never miss a filing deadline. Here's your comprehensive guide to all major tax and compliance due dates for the year.",
    category: "Tax Deadlines",
    date: "January 30, 2026",
  },
  {
    slug: "gst-input-tax-credit",
    title: "Maximizing GST Input Tax Credit: Common Mistakes to Avoid",
    excerpt: "Learn how to optimize your ITC claims while staying compliant with the latest GST regulations and reconciliation requirements.",
    category: "GST Updates",
    date: "January 15, 2026",
  },
  {
    slug: "startup-compliance-checklist",
    title: "Compliance Checklist for New Startups in India",
    excerpt: "A practical guide covering all essential registrations, filings and compliance requirements every new startup must complete.",
    category: "Compliance Tips",
    date: "January 5, 2026",
  },
];

const categoryColors: Record<string, string> = {
  "GST Updates": "bg-accent/10 text-accent",
  "Income Tax": "bg-primary/10 text-primary",
  "Compliance Tips": "bg-emerald-50 text-emerald-700",
  "Tax Deadlines": "bg-amber-50 text-amber-700",
};

const Blog = () => (
  <Layout>
    <section className="bg-primary py-20 md:py-28">
      <div className="container-narrow">
        <p className="text-accent font-display font-semibold text-sm uppercase tracking-widest mb-3">Blog & Insights</p>
        <h1 className="text-4xl md:text-5xl font-display font-bold text-primary-foreground max-w-3xl leading-tight">
          Tax Updates, Tips & Expert Insights
        </h1>
      </div>
    </section>

    <Section>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {posts.map((post) => (
          <article key={post.slug} className="bg-card rounded-xl border border-border overflow-hidden hover:shadow-md transition-shadow group">
            <div className="p-7">
              <div className="flex items-center gap-3 mb-4">
                <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${categoryColors[post.category] || "bg-muted text-muted-foreground"}`}>
                  {post.category}
                </span>
                <span className="text-muted-foreground text-xs flex items-center gap-1">
                  <Calendar className="w-3 h-3" /> {post.date}
                </span>
              </div>
              <h3 className="font-display font-semibold text-foreground mb-3 leading-snug">{post.title}</h3>
              <p className="text-muted-foreground font-body text-sm leading-relaxed mb-4">{post.excerpt}</p>
              <span className="text-accent text-sm font-medium inline-flex items-center gap-1 group-hover:gap-2 transition-all">
                Read More <ArrowRight className="w-4 h-4" />
              </span>
            </div>
          </article>
        ))}
      </div>
    </Section>
  </Layout>
);

export default Blog;
