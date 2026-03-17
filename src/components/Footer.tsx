import { Link } from "react-router-dom";
import { Flame, Instagram, Twitter, Linkedin, Youtube } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-card border-t border-border">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Flame className="w-6 h-6 text-primary" />
              <span className="text-lg font-display font-extrabold text-foreground">
                Fayerr
              </span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Fayerr — derived from the word fire. We carry a burning passion to
              help business owners grow, scale, and dominate their markets.
            </p>
            <div className="flex gap-3">
              {[Instagram, Twitter, Linkedin, Youtube].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-9 h-9 rounded-full bg-secondary flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-secondary/80 transition-colors"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-display font-bold text-foreground mb-4 text-sm">
              Services
            </h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {[
                "Social Media Marketing",
                "Branding & Identity",
                "Website Design",
                "Paid Advertising",
                "SEO & Content",
                "Email Marketing",
              ].map((s) => (
                <li key={s}>
                  <Link
                    to="/services"
                    className="hover:text-primary transition-colors"
                  >
                    {s}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-display font-bold text-foreground mb-4 text-sm">
              Company
            </h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {[
                { label: "About Us", to: "/about" },
                { label: "Results", to: "/results" },
                { label: "Contact", to: "/contact" },
              ].map((l) => (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    className="hover:text-primary transition-colors"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-display font-bold text-foreground mb-4 text-sm">
              Resources
            </h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {["Privacy Policy", "Terms of Service"].map((s) => (
                <li key={s}>
                  <a href="#" className="hover:text-primary transition-colors">
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="glow-line mt-12 mb-6" />
        <p className="text-center text-sm text-muted-foreground">
          © 2026 Fayerr Agency. Burning bright since day one. 🔥
        </p>
      </div>
    </footer>
  );
};

export default Footer;
