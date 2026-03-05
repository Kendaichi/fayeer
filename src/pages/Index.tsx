import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import FireParticles from "@/components/FireParticles";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  Megaphone, Palette, Globe, Target, Search, Users, Mail, Bot,
  Star, ArrowRight, Zap, Shield, TrendingUp
} from "lucide-react";

const stats = [
  { value: "500+", label: "Brands Ignited" },
  { value: "$50M+", label: "Revenue Generated" },
  { value: "98%", label: "Client Retention" },
  { value: "15+", label: "Industry Awards" },
];

const services = [
  { icon: Megaphone, title: "Social Media Marketing", desc: "Dominate every feed with scroll-stopping content." },
  { icon: Palette, title: "Branding & Identity", desc: "Craft a brand that burns into memory." },
  { icon: Globe, title: "Website Design", desc: "High-converting sites that look incredible." },
  { icon: Target, title: "Paid Advertising", desc: "Maximize ROI across every ad platform." },
];

const testimonials = [
  { name: "Sarah Chen", role: "CMO, TechFlow", quote: "Fayerr transformed our digital presence. Our engagement increased by 340% in just three months." },
  { name: "Marcus Johnson", role: "Founder, GreenEnergy Co", quote: "The ROI we've seen with Fayerr is unmatched. They truly understand how to ignite growth." },
  { name: "Emily Rodriguez", role: "Director, Luxe Fashion", quote: "Working with Fayerr feels like having a world-class team in-house. Absolutely phenomenal results." },
];

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
        <FireParticles />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background z-[1]" />
        <div className="relative z-10 container mx-auto px-4 text-center">
          <div className="opacity-0 animate-fade-in" style={{ animationDelay: "0.1s" }}>
            <span className="section-pill mb-6 inline-flex">🔥 FULL-SERVICE DIGITAL MARKETING</span>
          </div>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-extrabold leading-[0.95] mb-6 opacity-0 animate-fade-in" style={{ animationDelay: "0.2s" }}>
            We Ignite Brands
            <br />
            <span className="gradient-text">That Burn Bright</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 opacity-0 animate-fade-in" style={{ animationDelay: "0.4s" }}>
            We're a full-service digital marketing agency that turns brands into unstoppable forces. Strategy, creative, and performance — all fueled by fire.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center opacity-0 animate-fade-in" style={{ animationDelay: "0.6s" }}>
            <Link to="/contact">
              <Button variant="fire" size="lg">Ignite My Brand</Button>
            </Link>
            <Link to="/services">
              <Button variant="outline-fire" size="lg">Our Services</Button>
            </Link>
          </div>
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

      {/* Services Preview */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <span className="section-pill mb-4 inline-flex">🔥 WHAT WE DO</span>
            <h2 className="text-3xl md:text-5xl font-display font-extrabold mt-4">
              Services That
              <span className="gradient-text"> Set You Apart</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((s) => (
              <div key={s.title} className="card-fire p-6 group">
                <s.icon className="w-10 h-10 text-primary mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="font-display font-bold text-foreground mb-2">{s.title}</h3>
                <p className="text-sm text-muted-foreground">{s.desc}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link to="/services">
              <Button variant="outline-fire" size="lg">
                View All Services <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Why Fayerr */}
      <section className="py-24 bg-card">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <span className="section-pill mb-4 inline-flex">🔥 WHY FAYERR</span>
            <h2 className="text-3xl md:text-5xl font-display font-extrabold mt-4">
              Built to
              <span className="gradient-text"> Outperform</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Zap, title: "Lightning Fast Execution", desc: "We move fast without sacrificing quality. Your campaigns launch in days, not months." },
              { icon: TrendingUp, title: "ROI Obsessed", desc: "Every dollar you invest is tracked, optimized, and multiplied." },
              { icon: Shield, title: "Full Transparency", desc: "Real-time dashboards, weekly reports, and zero surprises." },
            ].map((item) => (
              <div key={item.title} className="card-fire p-8 text-center">
                <item.icon className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="font-display font-bold text-foreground mb-3 text-lg">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <span className="section-pill mb-4 inline-flex">🔥 TESTIMONIALS</span>
            <h2 className="text-3xl md:text-5xl font-display font-extrabold mt-4">
              What Our Clients
              <span className="gradient-text"> Say</span>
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

      {/* CTA Banner */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="card-fire p-12 md:p-16 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-ember/10" />
            <div className="relative z-10">
              <h2 className="text-3xl md:text-5xl font-display font-extrabold mb-4">
                Ready to
                <span className="gradient-text"> Ignite?</span>
              </h2>
              <p className="text-muted-foreground max-w-xl mx-auto mb-8">
                Let's build something extraordinary together. Your brand deserves to burn bright.
              </p>
              <Link to="/contact">
                <Button variant="fire" size="lg">Ignite My Brand</Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
