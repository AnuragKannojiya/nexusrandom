import React, { createContext, useContext, useState, useCallback, useEffect } from "react";
import { Link } from "wouter";
import { Shield } from "lucide-react";
import { Button } from "@/components/ui/button";

const STORAGE_KEY = "nexus_age_verified";
const THIRTY_DAYS_MS = 30 * 24 * 60 * 60 * 1000;

function checkVerification(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return false;
    const timestamp = parseInt(stored, 10);
    if (isNaN(timestamp)) return false;
    return Date.now() - timestamp < THIRTY_DAYS_MS;
  } catch {
    return false;
  }
}

interface AgeGateContextValue {
  isVerified: boolean;
  requireVerification: (onConfirmed: () => void) => void;
}

const AgeGateContext = createContext<AgeGateContextValue>({
  isVerified: false,
  requireVerification: (cb) => cb(),
});

export function useAgeGate() {
  return useContext(AgeGateContext);
}

/**
 * Provides non-blocking 18+ confirmation triggered only when a visitor
 * initiates a live chat session, keeping public landing and content pages
 * unobstructed for visitors and search crawlers.
 */
export function AgeGateProvider({ children }: { children: React.ReactNode }) {
  const [isVerified, setIsVerified] = useState<boolean>(false);
  const [isOpen, setIsOpen] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const [pendingAction, setPendingAction] = useState<(() => void) | null>(null);

  useEffect(() => {
    setIsVerified(checkVerification());
  }, []);

  const requireVerification = useCallback((onConfirmed: () => void) => {
    if (checkVerification()) {
      setIsVerified(true);
      onConfirmed();
      return;
    }
    setAgreed(false);
    setPendingAction(() => onConfirmed);
    setIsOpen(true);
  }, []);

  const handleConfirm = () => {
    try {
      localStorage.setItem(STORAGE_KEY, Date.now().toString());
    } catch (err) {
      console.error("Failed to save age verification:", err);
    }
    setIsVerified(true);
    setIsOpen(false);
    const action = pendingAction;
    setPendingAction(null);
    action?.();
  };

  const handleCancel = () => {
    setIsOpen(false);
    setPendingAction(null);
  };

  return (
    <AgeGateContext.Provider value={{ isVerified, requireVerification }}>
      {children}

      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="age-gate-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/85 backdrop-blur-md overflow-y-auto"
        >
          <div className="relative z-10 w-full max-w-md backdrop-blur-xl bg-card/95 border border-white/15 rounded-2xl p-6 sm:p-8 shadow-2xl space-y-6 text-center">
            <div className="mx-auto w-14 h-14 rounded-2xl bg-primary/10 border border-primary/30 flex items-center justify-center shadow-[0_0_20px_rgba(0,255,255,0.2)]">
              <Shield className="w-7 h-7 text-primary" />
            </div>

            <div className="space-y-2">
              <h2 id="age-gate-title" className="text-2xl font-bold tracking-tight text-white">
                Confirm You Are 18+
              </h2>
              <p className="text-sm text-muted-foreground leading-relaxed">
                NexusRandom is a moderated video and text chat community for users aged 18 and older. Please confirm your age and accept our policies before joining a live session.
              </p>
            </div>

            <div className="flex items-start space-x-3 text-left p-3.5 rounded-xl bg-white/5 border border-white/10">
              <input
                id="age-gate-consent"
                type="checkbox"
                checked={agreed}
                onChange={(e) => setAgreed(e.target.checked)}
                className="mt-1 w-4 h-4 rounded border-white/30 bg-transparent accent-primary cursor-pointer"
              />
              <label
                htmlFor="age-gate-consent"
                className="text-xs sm:text-sm text-muted-foreground leading-snug cursor-pointer select-none"
              >
                I confirm I am 18+ years old and agree to the{" "}
                <Link
                  href="/terms"
                  onClick={handleCancel}
                  className="text-primary underline-offset-4 hover:underline transition-colors font-medium"
                >
                  Terms of Service
                </Link>{" "}
                and{" "}
                <Link
                  href="/guidelines"
                  onClick={handleCancel}
                  className="text-primary underline-offset-4 hover:underline transition-colors font-medium"
                >
                  Community Guidelines
                </Link>
                .
              </label>
            </div>

            <div className="space-y-2.5 pt-1">
              <Button
                type="button"
                onClick={handleConfirm}
                disabled={!agreed}
                className="w-full h-11 text-sm sm:text-base font-bold bg-primary hover:bg-primary/90 text-black rounded-xl shadow-[0_0_20px_rgba(0,255,255,0.35)] transition-all disabled:opacity-40 disabled:shadow-none cursor-pointer disabled:cursor-not-allowed"
              >
                Confirm &amp; Start Chat
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={handleCancel}
                className="w-full h-10 border-white/20 text-muted-foreground hover:text-white hover:border-white/40 rounded-xl transition-all cursor-pointer"
              >
                Cancel
              </Button>
            </div>
          </div>
        </div>
      )}
    </AgeGateContext.Provider>
  );
}
