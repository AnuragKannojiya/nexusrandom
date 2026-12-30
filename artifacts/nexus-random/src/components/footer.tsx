import { Link } from "wouter";
import { Shield } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-border/50 bg-black/50 backdrop-blur-md px-4 sm:px-6 py-6 sm:py-8">
      <div className="max-w-7xl mx-auto space-y-5">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-full bg-primary/20 border border-primary/50 flex items-center justify-center">
              <Shield className="w-3 h-3 text-primary" />
            </div>
            <span className="text-sm font-bold text-white tracking-tight">
              NEXUS<span className="text-primary">RANDOM</span>
            </span>
          </Link>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs sm:text-sm text-muted-foreground">
            <Link href="/guides" className="hover:text-primary transition-colors">
              Guides
            </Link>
            <Link href="/about" className="hover:text-primary transition-colors">
              About
            </Link>
            <Link href="/safety" className="hover:text-primary transition-colors">
              Safety Centre
            </Link>
            <Link href="/faq" className="hover:text-primary transition-colors">
              FAQ
            </Link>
            <Link href="/contact" className="hover:text-primary transition-colors">
              Contact
            </Link>
            <Link href="/terms" className="hover:text-primary transition-colors">
              Terms of Service
            </Link>
            <Link href="/privacy" className="hover:text-primary transition-colors">
              Privacy Policy
            </Link>
            <Link href="/guidelines" className="hover:text-primary transition-colors">
              Community Guidelines
            </Link>
          </nav>

          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-medium shrink-0">
            <Shield className="w-3.5 h-3.5 text-primary shrink-0" />
            <span>Moderated Platform</span>
          </div>
        </div>

        <div className="border-t border-border/30 pt-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-muted-foreground">
          <p>© 2026 NexusRandom. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Link href="/contact" className="hover:text-primary transition-colors">
              support@nexus-random.online
            </Link>
            <span>•</span>
            <Link href="/privacy" className="hover:text-primary transition-colors">
              Privacy &amp; Cookies
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
