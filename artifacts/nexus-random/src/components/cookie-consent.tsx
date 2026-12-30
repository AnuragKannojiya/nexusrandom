import { useState, useEffect } from "react";
import { Link } from "wouter";
import { Cookie } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const STORAGE_KEY = "nexus_cookie_consent";

export function CookieConsent() {
  const [shouldRender, setShouldRender] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    try {
      const consent = localStorage.getItem(STORAGE_KEY);
      if (!consent) {
        setShouldRender(true);
        const timer = setTimeout(() => setIsVisible(true), 50);
        return () => clearTimeout(timer);
      }
      return undefined;
    } catch {
      setShouldRender(true);
      const timer = setTimeout(() => setIsVisible(true), 50);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    try {
      localStorage.setItem(STORAGE_KEY, "accepted");
    } catch (err) {
      console.error("Failed to save cookie consent:", err);
    }
    setIsVisible(false);
    setTimeout(() => setShouldRender(false), 300);
  };

  const handleDecline = () => {
    try {
      localStorage.setItem(STORAGE_KEY, "declined");
    } catch (err) {
      console.error("Failed to save cookie consent:", err);
    }
    setIsVisible(false);
    setTimeout(() => setShouldRender(false), 300);
  };

  if (!shouldRender) {
    return null;
  }

  return (
    <aside
      aria-label="Cookie Consent"
      className={cn(
        "fixed bottom-0 left-0 right-0 z-40 border-t border-white/10 bg-black/85 backdrop-blur-xl px-4 sm:px-6 py-4 shadow-2xl transition-all duration-300 ease-out transform",
        isVisible ? "translate-y-0 opacity-100" : "translate-y-full opacity-0 pointer-events-none"
      )}
    >
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-start gap-3 text-left">
          <Cookie className="w-5 h-5 text-primary shrink-0 mt-0.5" />
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            We use cookies and similar technologies to improve your experience, serve personalized ads through Google AdSense, and analyze traffic via Google Analytics. By continuing to use NexusRandom, you consent to our use of cookies.{" "}
            <Link
              href="/privacy"
              className="text-primary underline-offset-4 hover:underline font-medium transition-colors inline-block"
            >
              Privacy Policy
            </Link>
          </p>
        </div>

        <div className="flex items-center gap-3 w-full md:w-auto shrink-0 justify-end">
          <Button
            type="button"
            variant="outline"
            onClick={handleDecline}
            className="flex-1 md:flex-initial h-9 sm:h-10 px-4 text-xs sm:text-sm border-white/20 text-muted-foreground hover:text-white hover:border-white/40 rounded-xl transition-all cursor-pointer"
          >
            Decline
          </Button>
          <Button
            type="button"
            onClick={handleAccept}
            className="flex-1 md:flex-initial h-9 sm:h-10 px-5 text-xs sm:text-sm font-bold bg-primary hover:bg-primary/90 text-black rounded-xl shadow-[0_0_15px_rgba(0,255,255,0.3)] hover:shadow-[0_0_25px_rgba(0,255,255,0.5)] transition-all cursor-pointer"
          >
            Accept
          </Button>
        </div>
      </div>
    </aside>
  );
}
