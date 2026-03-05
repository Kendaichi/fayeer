import { useState } from "react";
import { Button } from "@/components/ui/button";
import FireParticles from "@/components/FireParticles";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Mail, Phone, MapPin } from "lucide-react";

const serviceOptions = [
  "Social Media Marketing",
  "Branding & Identity",
  "Website Design",
  "Paid Advertising",
  "SEO & Content",
  "Lead Generation",
  "Email Marketing",
  "AI Copywriting",
  "Full-Service Package",
];

const Contact = () => {
  const [form, setForm] = useState({
    name: "", email: "", phone: "", company: "", service: "", message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Thank you! We'll be in touch shortly. 🔥");
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <FireParticles />
        <div className="relative z-10 container mx-auto px-4 text-center">
          <span className="section-pill mb-6 inline-flex opacity-0 animate-fade-in" style={{ animationDelay: "0.1s" }}>🔥 GET IN TOUCH</span>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-extrabold leading-[0.95] mb-6 opacity-0 animate-fade-in" style={{ animationDelay: "0.2s" }}>
            Ready to Ignite
            <br />
            <span className="gradient-text">Your Brand? 🔥</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto opacity-0 animate-fade-in" style={{ animationDelay: "0.4s" }}>
            Fill out the form and one of our senior strategists will reach out within 24 hours to discuss how we can help you grow, scale, and dominate.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Info */}
            <div className="space-y-8">
              <h2 className="text-2xl md:text-3xl font-display font-extrabold">
                Let's Start a
                <span className="gradient-text"> Conversation</span>
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Whether you need a full-service marketing partner or help with a specific campaign, we're here to help your brand burn brighter.
              </p>
              <div className="space-y-6">
                {[
                  { icon: Mail, label: "Email", value: "hello@fayerr.com" },
                  { icon: Phone, label: "Phone", value: "+63 995 832 3192" },
                  { icon: MapPin, label: "Address", value: "12F One Bonifacio High Street,\nBGC, Taguig City, Philippines" },
                ].map((item) => (
                  <div key={item.label} className="flex gap-4 items-start">
                    <div className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center flex-shrink-0">
                      <item.icon className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-foreground">{item.label}</div>
                      <div className="text-sm text-muted-foreground whitespace-pre-line">{item.value}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="card-fire p-8 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="text-sm font-medium text-foreground mb-1.5 block">Full Name</label>
                  <input
                    type="text" required
                    className="w-full h-11 rounded-lg bg-secondary border border-border px-4 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                    placeholder="John Doe"
                    value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground mb-1.5 block">Email Address</label>
                  <input
                    type="email" required
                    className="w-full h-11 rounded-lg bg-secondary border border-border px-4 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                    placeholder="john@company.com"
                    value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="text-sm font-medium text-foreground mb-1.5 block">Phone Number</label>
                  <input
                    type="tel"
                    className="w-full h-11 rounded-lg bg-secondary border border-border px-4 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                    placeholder="+1 (555) 000-0000"
                    value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground mb-1.5 block">Company</label>
                  <input
                    type="text"
                    className="w-full h-11 rounded-lg bg-secondary border border-border px-4 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                    placeholder="Your Company"
                    value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })}
                  />
                </div>
              </div>
              <div>
                <label className="text-sm font-medium text-foreground mb-1.5 block">Service Interest</label>
                <select
                  className="w-full h-11 rounded-lg bg-secondary border border-border px-4 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 appearance-none"
                  value={form.service} onChange={(e) => setForm({ ...form, service: e.target.value })}
                >
                  <option value="">Select a service</option>
                  {serviceOptions.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-sm font-medium text-foreground mb-1.5 block">Your Message</label>
                <textarea
                  rows={4}
                  className="w-full rounded-lg bg-secondary border border-border px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none"
                  placeholder="Tell us about your project..."
                  value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })}
                />
              </div>
              <Button type="submit" variant="fire" size="lg" className="w-full">
                Ignite the Conversation 🔥
              </Button>
            </form>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Contact;
