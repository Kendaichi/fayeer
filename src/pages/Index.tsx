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
  { icon: Megaphone, title: "Social Media Marketing", desc: "Content strategies built around engagement, community, and conversion." },
  { icon: Palette, title: "Branding & Identity", desc: "Cohesive visual identities that resonate and stand apart." },
  { icon: Globe, title: "Website Design", desc: "Conversion-optimized sites that balance aesthetics with performance." },
  { icon: Target, title: "Paid Advertising", desc: "Data-driven campaigns laser-focused on ROI across every platform." },
];

const testimonials = [
  { name: "James Whitfield", role: "CEO, NovaBuild Co.", quote: "Fayerr completely transformed how we approach digital marketing. Within six months, our inbound leads tripled and our cost per acquisition dropped by 40%. They don't just deliver — they overdeliver." },
  { name: "Sophia Reyes", role: "Founder, Lumière Skincare", quote: "We'd worked with two other agencies before Fayerr and were ready to give up on paid ads entirely. They turned our Meta campaigns around in 90 days and we hit our best revenue month ever. Remarkable team." },
  { name: "Daniel Park", role: "Director of Growth, Stackr Labs", quote: "What sets Fayerr apart is the transparency. We always know exactly where our budget is going and what it's returning. Our ROAS has gone from 1.8x to 5.4x in under a year. That speaks for itself." },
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
            <span className="section-pill mb-6 inline-flex">🔥 Fueled by Passion. Driven by Results.</span>
          </div>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-extrabold leading-[0.95] mb-6 opacity-0 animate-fade-in" style={{ animationDelay: "0.2s" }}>
            We Ignite Brands
            <br />
            <span className="gradient-text">That Burn Bright</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 opacity-0 animate-fade-in" style={{ animationDelay: "0.4s" }}>
            From startups finding their footing to established brands ready to scale — we bring the strategy, creativity, and execution to help you dominate your market. No fluff. Just results.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center opacity-0 animate-fade-in" style={{ animationDelay: "0.6s" }}>
            <Link to="/contact">
              <Button variant="fire" size="lg">Ignite My Brand →</Button>
            </Link>
            <Link to="/services">
              <Button variant="outline-fire" size="lg">🔥 Our Services</Button>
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
              Everything Your Brand Needs,
              <span className="gradient-text"> Under One Roof</span>
            </h2>
            <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">From visibility to conversions, we cover every touchpoint of your digital presence with precision and purpose.</p>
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
              We Don't Just Run Campaigns.
              <span className="gradient-text"> We Build Momentum.</span>
            </h2>
          </div>
          <p className="text-muted-foreground text-center max-w-3xl mx-auto mb-10 text-lg leading-relaxed">
            Most agencies hand you a report and call it results. We obsess over your growth metrics, iterate relentlessly, and treat your brand like it's our own. When you win, we win.
          </p>
          <div className="text-center">
            <Link to="/about">
              <Button variant="outline-fire" size="lg">
                Learn More About Us <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <span className="section-pill mb-4 inline-flex">🔥 TESTIMONIALS</span>
            <h2 className="text-3xl md:text-5xl font-display font-extrabold mt-4">
              Clients Who Feel
              <span className="gradient-text"> The Fire 🔥</span>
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

      {/* CTA Banner */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="card-fire p-12 md:p-16 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-ember/10" />
            <div className="relative z-10">
              <h2 className="text-3xl md:text-5xl font-display font-extrabold mb-4">
                Ready to Stop
                <span className="gradient-text"> Blending In?</span>
              </h2>
              <p className="text-muted-foreground max-w-xl mx-auto mb-8">
                Let's build a brand that people remember — and a pipeline that never runs dry.
              </p>
              <Link to="/contact">
                <Button variant="fire" size="lg">Start the Conversation →</Button>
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
