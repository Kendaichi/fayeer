import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import FireParticles from "@/components/FireParticles";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  Megaphone, Palette, Globe, Target, Search, Users, Mail, Bot
} from "lucide-react";

const services = [
  { icon: Megaphone, title: "Social Media Marketing", desc: "Build a magnetic social presence that attracts, engages, and converts your ideal audience across every major platform." },
  { icon: Palette, title: "Branding & Identity", desc: "From logo to full brand system, we craft identities that are impossible to forget and impossible to ignore." },
  { icon: Globe, title: "Website Design", desc: "High-performance websites engineered for conversion, built with stunning design and blazing-fast load times." },
  { icon: Target, title: "Paid Advertising", desc: "Strategic ad campaigns on Google, Meta, TikTok and more — optimized daily for maximum ROI." },
  { icon: Search, title: "SEO & Content", desc: "Dominate search results with data-driven SEO strategies and content that ranks, resonates, and converts." },
  { icon: Users, title: "Lead Generation", desc: "Fill your pipeline with qualified leads using multi-channel funnels built for scale." },
  { icon: Mail, title: "Email Marketing", desc: "Automated email sequences that nurture, convert, and retain — with open rates that defy industry averages." },
  { icon: Bot, title: "AI Copywriting", desc: "Leverage cutting-edge AI tools combined with human creativity to produce content at scale without sacrificing quality." },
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
            Full-Stack Digital
            <br />
            <span className="gradient-text">Marketing Services</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto opacity-0 animate-fade-in" style={{ animationDelay: "0.4s" }}>
            Everything your brand needs to dominate digital — strategy, creative, and performance, all under one roof.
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
