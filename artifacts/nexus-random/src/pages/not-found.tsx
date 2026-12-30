import { Link } from "wouter";
import { ArrowLeft, BookOpen, HelpCircle, Mail, ShieldAlert } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { PageHead } from "@/components/page-head";

export default function NotFound() {
  return (
    <div className="min-h-[100dvh] flex flex-col relative overflow-hidden bg-background text-foreground">
      <PageHead
        title="Page Not Found (404) – NexusRandom"
        description="The page you requested could not be found on NexusRandom. Explore our video chat, safety guides, FAQ, or contact support."
        canonicalPath="/"
        noIndex
      />
      <SiteHeader />

      <main className="flex-1 relative z-10 flex items-center justify-center px-4 py-16">
        <div className="w-full max-w-lg bg-card/60 backdrop-blur-xl border border-white/10 rounded-2xl p-8 text-center space-y-6">
          <div className="mx-auto w-14 h-14 rounded-2xl bg-destructive/10 border border-destructive/30 flex items-center justify-center">
            <ShieldAlert className="w-7 h-7 text-destructive" />
          </div>

          <div className="space-y-2">
            <p className="text-xs font-mono uppercase tracking-widest text-primary">Error 404</p>
            <h1 className="text-2xl sm:text-3xl font-bold text-white">Page Not Found</h1>
            <p className="text-sm text-muted-foreground leading-relaxed">
              The link you followed may be broken or the page may have moved. Use the links below to return to NexusRandom.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 text-xs sm:text-sm">
            <Link
              href="/"
              className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-primary text-black font-semibold hover:bg-primary/90 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Back Home
            </Link>
            <Link
              href="/guides"
              className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-white/5 border border-white/10 text-white hover:border-primary/40 transition-colors"
            >
              <BookOpen className="w-4 h-4 text-primary" />
              Read Guides
            </Link>
            <Link
              href="/faq"
              className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-white/5 border border-white/10 text-white hover:border-primary/40 transition-colors"
            >
              <HelpCircle className="w-4 h-4 text-primary" />
              Help &amp; FAQ
            </Link>
            <Link
              href="/contact"
              className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-white/5 border border-white/10 text-white hover:border-primary/40 transition-colors"
            >
              <Mail className="w-4 h-4 text-primary" />
              Contact Us
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
