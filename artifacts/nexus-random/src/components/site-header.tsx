import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Video, Menu, X } from "lucide-react";

const NAV_ITEMS = [
  { href: "/", label: "Home" },
  { href: "/guides", label: "Guides" },
  { href: "/safety", label: "Safety" },
  { href: "/faq", label: "FAQ" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

interface SiteHeaderProps {
  onlineCount?: number;
  compact?: boolean;
  hideNav?: boolean;
}

export function SiteHeader({ onlineCount, compact = false, hideNav = false }: SiteHeaderProps) {
  const [location] = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === "/") return location === "/";
    return location === href || location.startsWith(`${href}/`);
  };

  return (
    <header
      className={`sticky top-0 z-40 border-b border-border/50 bg-black/55 backdrop-blur-md px-4 sm:px-6 ${
        compact ? "py-1.5 sm:py-2" : "py-3 sm:py-3.5"
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <div className="w-8 h-8 rounded-full bg-primary/20 border border-primary/50 flex items-center justify-center">
            <Video className="w-4 h-4 text-primary" />
          </div>
          <span className="text-lg sm:text-xl font-bold tracking-tight text-white drop-shadow-[0_0_10px_rgba(0,255,255,0.5)]">
            NEXUS<span className="text-primary">RANDOM</span>
          </span>
        </Link>

        {!hideNav && (
          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-5 text-xs sm:text-sm">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={
                  isActive(item.href)
                    ? "text-primary font-semibold"
                    : "text-muted-foreground hover:text-white transition-colors"
                }
              >
                {item.label}
              </Link>
            ))}
          </nav>
        )}

        <div className="flex items-center gap-2.5 shrink-0">
          <div className="flex items-center gap-1.5 sm:gap-2 bg-primary/10 border border-primary/30 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full">
            <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-primary animate-pulse shadow-[0_0_8px_rgba(0,255,255,1)]" />
            <span className="text-xs sm:text-sm font-medium text-primary">
              {onlineCount && onlineCount > 0
                ? `${onlineCount.toLocaleString()} online`
                : "WebRTC Live"}
            </span>
          </div>

          {!hideNav && (
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className="md:hidden p-2 rounded-lg border border-white/10 bg-white/5 text-white hover:border-primary/40 transition-colors"
            >
              {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          )}
        </div>
      </div>

      {!hideNav && mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden mt-3 pt-3 border-t border-white/10 flex flex-wrap gap-2"
        >
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                isActive(item.href)
                  ? "bg-primary/15 border-primary/40 text-primary"
                  : "bg-white/5 border-white/10 text-muted-foreground hover:text-white"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
