import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import FireParticles from "@/components/FireParticles";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Star } from "lucide-react";

const stats = [
  { value: "500+", label: "Brands Ignited" },
  { value: "$50M+", label: "Revenue Generated" },
  { value: "98%", label: "Client Retention Rate" },
  { value: "4.9★", label: "Average Client Rating" },
];

const caseStudies = [
  {
    client: "NovaBuild Co.",
    industry: "B2B SaaS",
    challenge: "Low inbound pipeline, high reliance on outbound cold outreach",
    whatWeDid: "Rebuilt their SEO architecture, launched a LinkedIn thought leadership campaign, and introduced a lead magnet funnel",
    results: [
      { metric: "3x", label: "Inbound Leads in 6 Months" },
      { metric: "40%", label: "Reduction in Cost Per Acquisition" },
      { metric: "220%", label: "Increase in Organic Traffic" },
    ],
  },
  {
    client: "Lumière Skincare",
    industry: "E-commerce / Beauty",
    challenge: "Underperforming Meta ad account with rising CPMs and poor ROAS",
    whatWeDid: "Full creative overhaul, audience restructure, and UGC-driven ad strategy",
    results: [
      { metric: "1.4x → 4.8x", label: "ROAS Improvement" },
      { metric: "67%", label: "Decrease in Cost Per Purchase" },
      { metric: "#1", label: "Best Revenue Month (Month 3)" },
    ],
  },
  {
    client: "Stackr Labs",
    industry: "Fintech Startup",
    challenge: "Zero brand presence, no content strategy, launching into a competitive space",
    whatWeDid: "Built brand identity from scratch, launched SEO + paid strategy simultaneously, created a full content engine",
    results: [
      { metric: "18K", label: "Monthly Visitors in 9 Months" },
      { metric: "3", label: "Industry Publications Featured" },
      { metric: "$1.2M", label: "Attributed Pipeline" },
    ],
  },
];

const testimonials = [
  { name: "James Whitfield", role: "CEO, NovaBuild Co.", quote: "Fayerr completely transformed how we approach digital marketing. Within six months, our inbound leads tripled and our cost per acquisition dropped by 40%. They don't just deliver — they overdeliver." },
  { name: "Sophia Reyes", role: "Founder, Lumière Skincare", quote: "We'd worked with two other agencies before Fayerr and were ready to give up on paid ads entirely. They turned our Meta campaigns around in 90 days and we hit our best revenue month ever. Remarkable team." },
  { name: "Daniel Park", role: "Director of Growth, Stackr Labs", quote: "What sets Fayerr apart is the transparency. We always know exactly where our budget is going and what it's returning. Our ROAS has gone from 1.8x to 5.4x in under a year. That speaks for itself." },
];

const Results = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <FireParticles />
        <div className="relative z-10 container mx-auto px-4 text-center">
          <span className="section-pill mb-6 inline-flex opacity-0 animate-fade-in" style={{ animationDelay: "0.1s" }}>🔥 OUR RESULTS</span>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-extrabold leading-[0.95] mb-6 opacity-0 animate-fade-in" style={{ animationDelay: "0.2s" }}>
            Numbers That
            <br />
            <span className="gradient-text">Don't Lie</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto opacity-0 animate-fade-in" style={{ animationDelay: "0.4s" }}>
            We measure our success by one thing — yours. Here's what happens when strategy meets execution.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 border-y border-border">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl md:text-4xl font-display font-extrabold gradient-text mb-2">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section className="py-24">
        <div className="container mx-auto px-4 space-y-8">
          {caseStudies.map((study, i) => (
            <div key={study.client} className="card-fire p-8 md:p-12 opacity-0 animate-fade-in" style={{ animationDelay: `${0.15 * i}s` }}>
              <div className="flex flex-col md:flex-row md:items-start gap-8">
                <div className="flex-1">
                  <div className="text-xs font-semibold text-primary uppercase tracking-widest mb-2">{study.industry}</div>
                  <h3 className="text-2xl md:text-3xl font-display font-extrabold text-foreground mb-4">{study.client}</h3>
                  <p className="text-muted-foreground leading-relaxed mb-2"><span className="text-foreground font-semibold">Challenge:</span> {study.challenge}</p>
                  <p className="text-muted-foreground leading-relaxed"><span className="text-foreground font-semibold">What We Did:</span> {study.whatWeDid}</p>
                </div>
                <div className="grid grid-cols-3 gap-6 md:min-w-[340px]">
                  {study.results.map((r) => (
                    <div key={r.label} className="text-center">
                      <div className="text-2xl md:text-3xl font-display font-extrabold gradient-text">{r.metric}</div>
                      <div className="text-xs text-muted-foreground mt-1">{r.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-card">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <span className="section-pill mb-4 inline-flex">🔥 CLIENT VOICES</span>
            <h2 className="text-3xl md:text-5xl font-display font-extrabold mt-4">
              Hear It From
              <span className="gradient-text"> Them</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div key={t.name} className="card-fire p-8">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-foreground mb-6 leading-relaxed">"{t.quote}"</p>
                <div>
                  <div className="font-semibold text-foreground">— {t.name}</div>
                  <div className="text-sm text-muted-foreground">{t.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-display font-extrabold mb-4">
            Your brand could be
            <span className="gradient-text"> next</span>
          </h2>
          <p className="text-muted-foreground mb-8 max-w-lg mx-auto">Let's talk about how Fayerr can ignite your growth.</p>
          <Link to="/contact">
            <Button variant="fire" size="lg">Start Your Journey</Button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Results;
