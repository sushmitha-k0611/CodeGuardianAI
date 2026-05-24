import { Shield, Twitter, Github, Linkedin } from "lucide-react";
import { Link } from "@tanstack/react-router";

export function Footer() {
  return (
    <footer className="border-t border-border mt-24">
      <div className="mx-auto max-w-7xl px-6 py-12 grid gap-8 md:grid-cols-3">
        <div>
          <Link to="/" className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-primary">
              <Shield className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="font-semibold">CodeGuardian <span className="text-gradient">AI</span></span>
          </Link>
          <p className="mt-3 text-sm text-muted-foreground max-w-xs">
            AI-powered code reviews that catch bugs, security flaws, and performance issues in seconds.
          </p>
        </div>

        <div>
          <h4 className="text-sm font-semibold mb-3">Product</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link to="/features" className="hover:text-foreground">Features</Link></li>
            <li><Link to="/dashboard" className="hover:text-foreground">Dashboard</Link></li>
            <li><Link to="/about" className="hover:text-foreground">About</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold mb-3">Connect</h4>
          <div className="flex gap-3">
            <a href="#" aria-label="Twitter" className="h-9 w-9 inline-flex items-center justify-center rounded-lg border border-border hover:bg-accent transition-colors">
              <Twitter className="h-4 w-4" />
            </a>
            <a href="#" aria-label="GitHub" className="h-9 w-9 inline-flex items-center justify-center rounded-lg border border-border hover:bg-accent transition-colors">
              <Github className="h-4 w-4" />
            </a>
            <a href="#" aria-label="LinkedIn" className="h-9 w-9 inline-flex items-center justify-center rounded-lg border border-border hover:bg-accent transition-colors">
              <Linkedin className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-border py-6 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} CodeGuardian AI. All rights reserved.
      </div>
    </footer>
  );
}
