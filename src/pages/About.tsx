import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import FireParticles from "@/components/FireParticles";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  Flame, Eye, TrendingUp, Zap, Award, ShieldCheck, CircleCheck
} from "lucide-react";

const values = [
  { icon: Flame, title: "Burning Passion", desc: "The name Fayerr comes from \"fire\" — we bring relentless energy and genuine care to every single campaign we run." },
  { icon: Eye, title: "Transparent Reporting", desc: "Real-time dashboards and detailed monthly reports so you always know exactly where your budget is going and what it's returning." },
  { icon: TrendingUp, title: "ROI Obsessed", desc: "Every strategy we build is grounded in measurable outcomes. If it doesn't move the needle, we don't do it." },
  { icon: Zap, title: "Rapid Execution", desc: "We move fast without sacrificing quality. Our agile teams are built for speed and precision in equal measure." },
  { icon: Award, title: "Award-Winning Team", desc: "Our strategists, creatives, and media buyers are industry-recognized experts with proven track records across sectors." },
  { icon: ShieldCheck, title: "Full Accountability", desc: "We own your results completely. If something isn't working, we say so — and we fix it. No excuses, no finger-pointing." },
];

const About = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <FireParticles />
        <div className="relative z-10 container mx-auto px-4 text-center">
          <span className="section-pill mb-6 inline-flex opacity-0 animate-fade-in" style={{ animationDelay: "0.1s" }}>🔥 WHY FAYERR</span>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-extrabold leading-[0.95] mb-6 opacity-0 animate-fade-in" style={{ animationDelay: "0.2s" }}>
            The Name Says
            <br />
            <span className="gradient-text">It All.</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto opacity-0 animate-fade-in" style={{ animationDelay: "0.4s" }}>
            Fayerr is derived from the word fire. It represents the burning passion we bring to every campaign, every strategy, and every client relationship. We don't clock in and clock out — we stay lit, constantly pushing creative and strategic boundaries to fuel your brand's success.
          </p>
          <div className="flex flex-wrap gap-3 justify-center mt-8 opacity-0 animate-fade-in" style={{ animationDelay: "0.5s" }}>
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/30 text-primary text-sm font-semibold">
              <CircleCheck className="w-4 h-4" /> Available for new projects
            </span>
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/30 text-primary text-sm font-semibold">
              <CircleCheck className="w-4 h-4" /> Global Reach
            </span>
          </div>
        </div>
      </section>

      {/* Values Grid */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((v, i) => (
              <div key={v.title} className="card-fire p-6 opacity-0 animate-fade-in" style={{ animationDelay: `${0.1 * i}s` }}>
                <v.icon className="w-10 h-10 text-primary mb-4" />
                <h3 className="font-display font-bold text-foreground mb-2">{v.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{v.desc}</p>
              </div>
            ))}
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
