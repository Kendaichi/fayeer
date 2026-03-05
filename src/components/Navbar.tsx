import { Link, useLocation } from "react-router-dom";
import { Flame } from "lucide-react";
import { Button } from "@/components/ui/button";

const navLinks = [
  { label: "Services", to: "/services" },
  { label: "Results", to: "/results" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];

const Navbar = () => {
  const location = useLocation();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border">
      <div className="container mx-auto flex items-center justify-between h-16 px-4">
        <Link to="/" className="flex items-center gap-2 group">
          <Flame className="w-7 h-7 text-primary group-hover:animate-glow-pulse" />
          <span className="text-xl font-display font-extrabold tracking-tight text-foreground">
            Fayerr
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`text-sm font-medium transition-colors hover:text-primary ${
                location.pathname === link.to ? "text-primary" : "text-muted-foreground"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <Link to="/contact">
          <Button variant="fire" size="default">
            Ignite My Brand
          </Button>
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
