import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const Layout = ({ children }: { children: React.ReactNode }) => (
  <div className="min-h-screen bg-background text-foreground">
    {/* Navbar */}
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
        <Link to="/" className="text-xl font-bold gradient-text">
          AutomateFlow
        </Link>
        <div className="hidden md:flex items-center gap-8">
          <Link to="/" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Home</Link>
          <Link to="/portfolio" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Portfolio</Link>
          <Link to="/contact" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Contact</Link>
        </div>
        <Link
          to="/contact"
          className="px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-all inline-flex items-center gap-2"
        >
          Hire Me <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </nav>

    {/* Main content with nav offset */}
    <main className="pt-16">{children}</main>

    {/* Footer */}
    <footer className="border-t border-border py-10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} AutomateFlow. All rights reserved.
      </div>
    </footer>
  </div>
);

export default Layout;
