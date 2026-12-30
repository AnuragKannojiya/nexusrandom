import { lazy, Suspense, useState, useCallback, useEffect } from "react";
import { Switch, Route, Redirect, Router as WouterRouter, useLocation } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Loader2 } from "lucide-react";
import Home from "@/pages/home";
import Guides from "@/pages/guides";
import GuideArticlePage from "@/pages/guide-article";
import Contact from "@/pages/contact";
import Terms from "@/pages/terms";
import Privacy from "@/pages/privacy";
import Guidelines from "@/pages/guidelines";
import About from "@/pages/about";
import Safety from "@/pages/safety";
import Faq from "@/pages/faq";
import NotFound from "@/pages/not-found";
import { AgeGateProvider } from "@/components/age-gate";
import { Footer } from "@/components/footer";
import { CookieConsent } from "@/components/cookie-consent";

const Moderation = lazy(() => import("@/pages/moderation"));

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: false,
      refetchOnWindowFocus: false,
    },
  },
});

function Router({ onChatActiveChange }: { onChatActiveChange: (active: boolean) => void }) {
  return (
    <Switch>
      <Route path="/">
        {() => <Home onChatActiveChange={onChatActiveChange} />}
      </Route>
      <Route path="/guide">
        {() => <Redirect to="/guides" replace />}
      </Route>
      <Route path="/guides" component={Guides} />
      <Route path="/guides/:slug" component={GuideArticlePage} />
      <Route path="/contact" component={Contact} />
      <Route path="/moderation">
        {() => (
          <Suspense
            fallback={
              <div className="min-h-screen flex items-center justify-center bg-background">
                <Loader2 className="w-8 h-8 text-primary animate-spin" />
              </div>
            }
          >
            <Moderation />
          </Suspense>
        )}
      </Route>
      <Route path="/terms" component={Terms} />
      <Route path="/privacy" component={Privacy} />
      <Route path="/guidelines" component={Guidelines} />
      <Route path="/about" component={About} />
      <Route path="/safety" component={Safety} />
      <Route path="/faq" component={Faq} />
      <Route component={NotFound} />
    </Switch>
  );
}

function AppShell() {
  const [location] = useLocation();
  const [isChatActive, setIsChatActive] = useState(false);

  const handleChatActiveChange = useCallback((active: boolean) => {
    setIsChatActive(active);
  }, []);

  useEffect(() => {
    if (location !== "/") {
      setIsChatActive(false);
    }
    window.scrollTo(0, 0);
  }, [location]);

  const hideFooter = location === "/moderation" || (location === "/" && isChatActive);

  return (
    <div className="min-h-[100dvh] flex flex-col">
      <div className="flex-1">
        <Router onChatActiveChange={handleChatActiveChange} />
      </div>
      {!hideFooter && <Footer />}
    </div>
  );
}

export function App({ ssrPath }: { ssrPath?: string }) {
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={ssrPath ? "" : base} ssrPath={ssrPath}>
          <AgeGateProvider>
            <AppShell />
          </AgeGateProvider>
          <CookieConsent />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
