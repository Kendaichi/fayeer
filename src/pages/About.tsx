import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import FireParticles from "@/components/FireParticles";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  Flame, Eye, TrendingUp, Zap, Award, ShieldCheck, CircleCheck
} from "lucide-react";

const values = [
  { icon: Flame, title: "Burning Passion", desc: "We pour everything we have into every project." },
  { icon: Eye, title: "Transparent Reporting", desc: "Real-time dashboards and no hidden agendas." },
  { icon: TrendingUp, title: "ROI Obsessed", desc: "Every decision we make is backed by data and results." },
  { icon: Zap, title: "Rapid Execution", desc: "We move fast — your campaigns launch in days, not months." },
  { icon: Award, title: "Award-Winning Team", desc: "Industry-recognized talent across every discipline." },
  { icon: ShieldCheck, title: "Full Accountability", desc: "We own the outcomes — the wins and the lessons." },
];

const About = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <FireParticles />
        <div className="relative z-10 container mx-auto px-4 text-center">
          <span className="section-pill mb-6 inline-flex opacity-0 animate-fade-in" style={{ animationDelay: "0.1s" }}>🔥 ABOUT US</span>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-extrabold leading-[0.95] mb-6 opacity-0 animate-fade-in" style={{ animationDelay: "0.2s" }}>
            The Name Says
            <br />
            <span className="gradient-text">It All</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto opacity-0 animate-fade-in" style={{ animationDelay: "0.4s" }}>
            Fayerr is derived from the word "fire" — and fire is everything we stand for.
          </p>
        </div>
      </section>

      {/* Story + Values */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            {/* Narrative */}
            <div className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-display font-extrabold">
                Born From
                <span className="gradient-text"> Fire</span>
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Fayerr was founded on a simple belief: every brand has the potential to burn bright. We exist to ignite that potential — through strategy, creativity, and relentless execution.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Our team of strategists, designers, developers, and growth marketers works as one integrated unit. No silos, no handoff friction — just pure, focused firepower aimed at your growth goals.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                From startups finding their spark to enterprises fueling their next phase, we bring the same intensity and commitment to every engagement. Because at Fayerr, we don't do lukewarm.
              </p>

              <div className="flex flex-wrap gap-3 pt-4">
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/30 text-primary text-sm font-semibold">
                  <CircleCheck className="w-4 h-4" /> Available for new projects
                </span>
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/30 text-primary text-sm font-semibold">
                  <CircleCheck className="w-4 h-4" /> Global Reach
                </span>
              </div>
            </div>

            {/* Values Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {values.map((v, i) => (
                <div key={v.title} className="card-fire p-5 opacity-0 animate-fade-in" style={{ animationDelay: `${0.1 * i}s` }}>
                  <v.icon className="w-8 h-8 text-primary mb-3" />
                  <h3 className="font-display font-bold text-foreground mb-1 text-sm">{v.title}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">{v.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-display font-extrabold mb-4">
            Ready to work with a team that
            <span className="gradient-text"> gives a damn?</span>
          </h2>
          <p className="text-muted-foreground mb-8 max-w-lg mx-auto">We're selective about who we work with — because when we commit, we go all in.</p>
          <Link to="/contact">
            <Button variant="fire" size="lg">Let's Talk</Button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
