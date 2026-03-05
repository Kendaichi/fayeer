import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import FireParticles from "@/components/FireParticles";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Star, TrendingUp, BarChart3, Users } from "lucide-react";

const caseStudies = [
  {
    client: "TechFlow",
    industry: "SaaS",
    results: [
      { metric: "340%", label: "Engagement Increase" },
      { metric: "2.5x", label: "Lead Volume" },
      { metric: "180%", label: "Revenue Growth" },
    ],
    desc: "Transformed TechFlow's digital presence with a full-funnel strategy spanning paid social, SEO, and conversion rate optimization.",
  },
  {
    client: "GreenEnergy Co",
    industry: "Clean Energy",
    results: [
      { metric: "$2.1M", label: "Pipeline Generated" },
      { metric: "65%", label: "Cost Per Lead Reduction" },
      { metric: "4.2x", label: "ROAS" },
    ],
    desc: "Built and scaled a multi-channel acquisition engine that fueled GreenEnergy's Series B growth trajectory.",
  },
  {
    client: "Luxe Fashion",
    industry: "E-Commerce",
    results: [
      { metric: "520%", label: "Social Growth" },
      { metric: "3.8x", label: "Return on Ad Spend" },
      { metric: "210%", label: "Online Sales" },
    ],
    desc: "Repositioned Luxe Fashion's brand identity and launched performance campaigns that shattered revenue targets.",
  },
];

const testimonials = [
  { name: "Sarah Chen", role: "CMO, TechFlow", quote: "Fayerr didn't just meet our goals — they obliterated them. Our board was stunned by the Q3 results." },
  { name: "Marcus Johnson", role: "Founder, GreenEnergy Co", quote: "The ROI speaks for itself. Fayerr is the only agency I've worked with that truly operates like a partner." },
  { name: "Emily Rodriguez", role: "Director, Luxe Fashion", quote: "From strategy to execution, Fayerr is in a league of their own. Our brand has never looked or performed better." },
];

const Results = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <FireParticles />
        <div className="relative z-10 container mx-auto px-4 text-center">
          <span className="section-pill mb-6 inline-flex opacity-0 animate-fade-in" style={{ animationDelay: "0.1s" }}>🔥 CASE STUDIES</span>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-extrabold leading-[0.95] mb-6 opacity-0 animate-fade-in" style={{ animationDelay: "0.2s" }}>
            Results That
            <br />
            <span className="gradient-text">Speak Volumes</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto opacity-0 animate-fade-in" style={{ animationDelay: "0.4s" }}>
            We don't just promise results — we prove them. Here's the fire we've brought to our clients.
          </p>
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
                  <p className="text-muted-foreground leading-relaxed">{study.desc}</p>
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
                  <div className="font-semibold text-foreground">{t.name}</div>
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
