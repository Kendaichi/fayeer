import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import FireParticles from "@/components/FireParticles";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  Megaphone, Palette, Globe, Target, Search, Users, Mail, Bot
} from "lucide-react";

const services = [
  { icon: Megaphone, title: "Social Media Marketing", desc: "We build and manage social presences that do more than collect followers. Our content strategies are built around engagement, community, and conversion — turning your audience into advocates." },
  { icon: Palette, title: "Branding & Identity", desc: "Your brand is more than a logo. We craft cohesive visual identities and brand voices that resonate deeply with your target audience and stand apart in crowded markets." },
  { icon: Globe, title: "Website Design", desc: "We design and build conversion-optimized websites that balance stunning aesthetics with performance. Every page is intentional — built to guide visitors toward action." },
  { icon: Target, title: "Paid Advertising", desc: "From Google Search to Meta and beyond, our paid media team runs data-driven campaigns laser-focused on ROI. We continuously test, optimize, and scale what works." },
  { icon: Search, title: "SEO & Content", desc: "We build sustainable organic growth through technical SEO, strategic content, and authority building — so your brand ranks where it matters and attracts buyers, not just browsers." },
  { icon: Users, title: "Lead Generation", desc: "We design multi-channel lead generation systems that fill your pipeline with high-intent, sales-ready prospects — not cold lists, but qualified opportunities ready to convert." },
  { icon: Mail, title: "Email Marketing", desc: "From welcome sequences to re-engagement campaigns, our email strategies nurture leads through every stage of the funnel and keep your existing customers coming back." },
  { icon: Bot, title: "AI Copywriting", desc: "We leverage AI-assisted content creation to produce high-quality, on-brand copy at scale — without sacrificing the nuance and voice that makes your brand distinctly yours." },
];

const Services = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <FireParticles />
        <div className="relative z-10 container mx-auto px-4 text-center">
          <span className="section-pill mb-6 inline-flex opacity-0 animate-fade-in" style={{ animationDelay: "0.1s" }}>🔥 WHAT WE DO</span>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-extrabold leading-[0.95] mb-6 opacity-0 animate-fade-in" style={{ animationDelay: "0.2s" }}>
            Full-Stack Digital Marketing
            <br />
            <span className="gradient-text">Services</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto opacity-0 animate-fade-in" style={{ animationDelay: "0.4s" }}>
            Everything you need to set your brand on fire — all under one roof. We combine strategy, creative, and technology to deliver marketing that actually moves the needle.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((s, i) => (
              <div key={s.title} className="card-fire p-6 group opacity-0 animate-fade-in" style={{ animationDelay: `${0.1 * i}s` }}>
                <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <s.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-display font-bold text-foreground mb-3">{s.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-display font-extrabold mb-4">
            Need a custom
            <span className="gradient-text"> solution?</span>
          </h2>
          <p className="text-muted-foreground mb-8 max-w-lg mx-auto">We tailor every engagement to your unique goals. Let's talk about what fire looks like for you.</p>
          <Link to="/contact">
            <Button variant="fire" size="lg">Get a Custom Proposal</Button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Services;
