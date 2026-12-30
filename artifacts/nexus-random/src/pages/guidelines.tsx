import { Link } from "wouter";
import {
  Shield, Eye, AlertTriangle, Ban, Heart,
  CameraOff, Lock, UserX, Flag, HelpCircle, Mail, CheckCircle2,
  Sparkles, Radio, Scale, Clock
} from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { PageHead } from "@/components/page-head";
import { STATIC_ROUTE_META } from "@/lib/seo";

export default function Guidelines() {
  const meta = STATIC_ROUTE_META["/guidelines"];
  return (
    <div className="min-h-[100dvh] flex flex-col relative overflow-hidden bg-background text-foreground">
      <PageHead
        title={meta.title}
        description={meta.description}
        canonicalPath={meta.canonicalPath}
        ogType={meta.ogType}
      />
      {/* Ambient background glow effect */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-primary/20 blur-[120px] rounded-full mix-blend-screen" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-accent/20 blur-[120px] rounded-full mix-blend-screen" />
      </div>

      <SiteHeader />

      {/* Main Content */}
      <main className="flex-1 relative z-10 max-w-4xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Page Hero */}
        <div className="space-y-3 mb-8 sm:mb-12 text-center sm:text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/30 text-primary text-xs font-mono">
            <Shield className="w-3.5 h-3.5" />
            <span>Safety First • 24/7 Moderation</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
            Community <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Guidelines</span>
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground max-w-2xl">
            NexusRandom is dedicated to providing an enjoyable, secure, and respectful live video chat environment.
            Everyone on our platform is expected to uphold these non-negotiable community rules.
          </p>
          <p className="text-xs text-muted-foreground font-mono">
            Effective: <span className="text-white font-semibold">September 2025</span>
          </p>
        </div>

        <div className="space-y-10 sm:space-y-12">
          {/* Section 1: Our Commitment to Safety */}
          <section className="bg-gradient-to-br from-card/60 via-card/40 to-primary/5 backdrop-blur-xl border border-primary/30 rounded-2xl p-6 sm:p-8 space-y-4 shadow-[0_0_25px_rgba(0,255,255,0.08)]">
            <div className="flex items-center gap-3 text-primary">
              <div className="w-10 h-10 rounded-xl bg-primary/15 border border-primary/40 flex items-center justify-center">
                <Shield className="w-5 h-5 text-primary" />
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-white">1. Our Commitment to Safety</h2>
            </div>
            <div className="text-sm text-muted-foreground leading-relaxed space-y-3">
              <p className="text-white font-medium">
                At NexusRandom, your safety, dignity, and peace of mind are our absolute top priority.
              </p>
              <p>
                We believe spontaneous global conversations should be thrilling, entertaining, and above all, safe.
                We have engineered our platform from the ground up to prevent abuse, deter predatory behavior,
                and maintain strict adherence to worldwide digital safety standards and Google AdSense publisher policies.
              </p>
              <p>
                NexusRandom strictly enforces a zero-tolerance policy against unlawful content, sexually explicit acts,
                hate speech, and harassment. By joining our network, you participate in a shared contract to treat
                every stranger with respect, courtesy, and human decency.
              </p>
            </div>
          </section>

          {/* Section 2: Community Rules */}
          <section className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-accent/15 border border-accent/40 flex items-center justify-center text-accent">
                <Scale className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-white">2. Platform Rules</h2>
                <p className="text-xs sm:text-sm text-muted-foreground">Every user must strictly comply with these core regulations:</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Rule 1: No Nudity or Sexual Content */}
              <div className="p-5 rounded-2xl bg-card/40 backdrop-blur-xl border border-destructive/40 relative overflow-hidden group hover:border-destructive/60 transition-all space-y-2.5">
                <div className="flex items-start justify-between gap-3">
                  <div className="w-9 h-9 rounded-xl bg-destructive/15 border border-destructive/30 flex items-center justify-center text-destructive">
                    <Ban className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded-full bg-destructive/20 text-destructive border border-destructive/40 font-bold tracking-wider">
                    Zero Tolerance
                  </span>
                </div>
                <h3 className="text-base font-bold text-white group-hover:text-destructive transition-colors">
                  No Nudity or Sexual Content
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Any exposure of nudity, genitals, buttocks, female breasts, masturbation, sexual acts, or lewd erotic displays is strictly forbidden. There are no warnings for this violation; any breach results in an immediate permanent ban.
                </p>
              </div>

              {/* Rule 2: No Harassment or Bullying */}
              <div className="p-5 rounded-2xl bg-card/40 backdrop-blur-xl border border-amber-500/40 relative overflow-hidden group hover:border-amber-500/60 transition-all space-y-2.5">
                <div className="flex items-start justify-between gap-3">
                  <div className="w-9 h-9 rounded-xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-400">
                    <AlertTriangle className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-400 border border-amber-500/40 font-bold tracking-wider">
                    Strict Ban
                  </span>
                </div>
                <h3 className="text-base font-bold text-white group-hover:text-amber-400 transition-colors">
                  No Harassment or Bullying
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  You may not intimidate, bully, threaten, stalk, shame, or mock other individuals. Sexual harassment, unsolicited sexual remarks, and non-consensual suggestive advances will lead to swift expulsion.
                </p>
              </div>

              {/* Rule 3: No Hate Speech or Discrimination */}
              <div className="p-5 rounded-2xl bg-card/40 backdrop-blur-xl border border-accent/40 relative overflow-hidden group hover:border-accent/60 transition-all space-y-2.5">
                <div className="flex items-start justify-between gap-3">
                  <div className="w-9 h-9 rounded-xl bg-accent/15 border border-accent/30 flex items-center justify-center text-accent">
                    <Shield className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded-full bg-accent/20 text-accent border border-accent/40 font-bold tracking-wider">
                    Zero Tolerance
                  </span>
                </div>
                <h3 className="text-base font-bold text-white group-hover:text-accent transition-colors">
                  No Hate Speech or Discrimination
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  We prohibit attacks, slurs, degrading rhetoric, or exclusion based on race, ethnicity, national origin, religion, sexual orientation, disability, or gender identity. NexusRandom is an inclusive space for all adults.
                </p>
              </div>

              {/* Rule 4: No Illegal Activities */}
              <div className="p-5 rounded-2xl bg-card/40 backdrop-blur-xl border border-rose-500/40 relative overflow-hidden group hover:border-rose-500/60 transition-all space-y-2.5">
                <div className="flex items-start justify-between gap-3">
                  <div className="w-9 h-9 rounded-xl bg-rose-500/15 border border-rose-500/30 flex items-center justify-center text-rose-400">
                    <Scale className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded-full bg-rose-500/20 text-rose-400 border border-rose-500/40 font-bold tracking-wider">
                    Legal Referral
                  </span>
                </div>
                <h3 className="text-base font-bold text-white group-hover:text-rose-400 transition-colors">
                  No Illegal Activities
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Do not display illegal narcotics, illicit substances, firearms, explosives, violent behavior, self-harm, or solicit illegal transactions. Severe breaches involving minors or violent threats are immediately reported to law enforcement authorities.
                </p>
              </div>

              {/* Rule 5: No Spam or Commercial Solicitation */}
              <div className="p-5 rounded-2xl bg-card/40 backdrop-blur-xl border border-yellow-500/40 relative overflow-hidden group hover:border-yellow-500/60 transition-all space-y-2.5">
                <div className="flex items-start justify-between gap-3">
                  <div className="w-9 h-9 rounded-xl bg-yellow-500/15 border border-yellow-500/30 flex items-center justify-center text-yellow-400">
                    <Radio className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded-full bg-yellow-500/20 text-yellow-400 border border-yellow-500/40 font-bold tracking-wider">
                    Bot Filter
                  </span>
                </div>
                <h3 className="text-base font-bold text-white group-hover:text-yellow-400 transition-colors">
                  No Spam or Commercial Solicitation
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  NexusRandom is designed for authentic human connection. Using automated chatbots, promotional scripts, sending unsolicited URLs, advertising commercial services, crypto schemes, or selling products is prohibited.
                </p>
              </div>

              {/* Rule 6: No Sharing Personal Information */}
              <div className="p-5 rounded-2xl bg-card/40 backdrop-blur-xl border border-primary/40 relative overflow-hidden group hover:border-primary/60 transition-all space-y-2.5">
                <div className="flex items-start justify-between gap-3">
                  <div className="w-9 h-9 rounded-xl bg-primary/15 border border-primary/30 flex items-center justify-center text-primary">
                    <Lock className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded-full bg-primary/20 text-primary border border-primary/40 font-bold tracking-wider">
                    Privacy Guard
                  </span>
                </div>
                <h3 className="text-base font-bold text-white group-hover:text-primary transition-colors">
                  No Sharing Personal Information
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Never disclose, solicit, broadcast, or demand personal identifying information (PII) including physical addresses, telephone numbers, financial details, or social accounts of third parties without permission (doxxing).
                </p>
              </div>

              {/* Rule 7: No Recording Without Consent */}
              <div className="p-5 rounded-2xl bg-card/40 backdrop-blur-xl border border-pink-500/40 relative overflow-hidden group hover:border-pink-500/60 transition-all space-y-2.5">
                <div className="flex items-start justify-between gap-3">
                  <div className="w-9 h-9 rounded-xl bg-pink-500/15 border border-pink-500/30 flex items-center justify-center text-pink-400">
                    <CameraOff className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded-full bg-pink-500/20 text-pink-400 border border-pink-500/40 font-bold tracking-wider">
                    Consent Mandatory
                  </span>
                </div>
                <h3 className="text-base font-bold text-white group-hover:text-pink-400 transition-colors">
                  No Recording Without Consent
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Screen-recording, capturing screenshots, live-streaming, or re-publishing strangers&rsquo; video feeds or audio onto social media or video platforms without their explicit, prior consent violates user rights and results in a permanent ban.
                </p>
              </div>

              {/* Rule 8: Respect All Users */}
              <div className="p-5 rounded-2xl bg-card/40 backdrop-blur-xl border border-emerald-500/40 relative overflow-hidden group hover:border-emerald-500/60 transition-all space-y-2.5">
                <div className="flex items-start justify-between gap-3">
                  <div className="w-9 h-9 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                    <Heart className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 font-bold tracking-wider">
                    Golden Rule
                  </span>
                </div>
                <h3 className="text-base font-bold text-white group-hover:text-emerald-400 transition-colors">
                  Respect All Users
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Foster goodwill and treat fellow human beings with kindness. If you do not wish to converse with someone, simply click the &ldquo;Next&rdquo; button politely. Disconnect gracefully rather than insulting or abusing your match.
                </p>
              </div>
            </div>
          </section>

          {/* Section 3: Content Moderation */}
          <section className="bg-card/40 backdrop-blur-xl border border-white/10 rounded-2xl p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-3 text-primary">
              <div className="w-10 h-10 rounded-xl bg-primary/15 border border-primary/40 flex items-center justify-center">
                <Eye className="w-5 h-5 text-primary" />
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-white">3. Content Moderation &amp; Safety Technology</h2>
            </div>
            <div className="text-sm text-muted-foreground leading-relaxed space-y-4">
              <div className="p-4 sm:p-5 rounded-xl bg-primary/10 border border-primary/30 text-white space-y-2">
                <p className="text-sm sm:text-base font-semibold text-primary">
                  NexusRandom uses a combination of advanced AI-powered content detection systems and trained human moderators who monitor the platform 24/7 to ensure compliance with these guidelines.
                </p>
                <p className="text-xs sm:text-sm text-muted-foreground">
                  Our defense-in-depth moderation architecture combines real-time computer vision heuristics, pattern recognition, and live human review workflows to safeguard every interaction.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-1.5">
                  <div className="flex items-center gap-2 text-white font-semibold text-xs sm:text-sm">
                    <Sparkles className="w-4 h-4 text-primary" />
                    AI-Powered Detection
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Automated client and server analysis continuously inspects media signals for prohibited visual patterns, rapid nudity exposure, and automated spam loops, instantly severing connections that violate policy.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-1.5">
                  <div className="flex items-center gap-2 text-white font-semibold text-xs sm:text-sm">
                    <Eye className="w-4 h-4 text-accent" />
                    24/7 Human Moderation
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Our dedicated human trust and safety moderators review user-submitted reports and anomalous activity queues 24 hours a day, 7 days a week to issue appropriate enforcement actions.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Section 4: Reporting Violations */}
          <section className="bg-card/40 backdrop-blur-xl border border-white/10 rounded-2xl p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-3 text-white">
              <div className="w-10 h-10 rounded-xl bg-destructive/15 border border-destructive/40 flex items-center justify-center text-destructive">
                <Flag className="w-5 h-5" />
              </div>
              <h2 className="text-xl sm:text-2xl font-bold">4. Reporting Violations</h2>
            </div>
            <div className="text-sm text-muted-foreground leading-relaxed space-y-3">
              <p>
                If you encounter a stranger violating any of our Community Guidelines, please report them immediately:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-1.5">
                  <div className="text-primary font-mono font-bold text-xs">STEP 1: CLICK REPORT</div>
                  <p className="text-xs text-muted-foreground">
                    Click the &ldquo;Report&rdquo; button located at the bottom right corner of the video interface during your chat.
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-1.5">
                  <div className="text-primary font-mono font-bold text-xs">STEP 2: SELECT REASON</div>
                  <p className="text-xs text-muted-foreground">
                    Choose the specific category: Nudity/Sexual Content, Harassment, Underage Minor, Spam/Bots, or Other.
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-1.5">
                  <div className="text-primary font-mono font-bold text-xs">STEP 3: INSTANT ACTION</div>
                  <p className="text-xs text-muted-foreground">
                    The report flags the session token for immediate review, disconnects the offender, and feeds their hashed token into the moderation queue.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Section 5: Tiered Consequences */}
          <section className="bg-card/40 backdrop-blur-xl border border-white/10 rounded-2xl p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-3 text-white">
              <div className="w-10 h-10 rounded-xl bg-primary/15 border border-primary/40 flex items-center justify-center text-primary">
                <Clock className="w-5 h-5" />
              </div>
              <h2 className="text-xl sm:text-2xl font-bold">5. Consequences for Violations</h2>
            </div>
            <div className="text-sm text-muted-foreground leading-relaxed space-y-4">
              <p>
                We enforce a tiered consequence structure based on the severity and frequency of infractions:
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="p-4 rounded-xl bg-yellow-500/10 border border-yellow-500/30 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono font-bold text-yellow-400">TIER 1</span>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-yellow-500/20 text-yellow-400 font-semibold">Warning</span>
                  </div>
                  <h4 className="text-white font-semibold text-sm">Session Disconnect</h4>
                  <p className="text-xs text-muted-foreground">
                    Minor or borderline infractions trigger an automated disconnection warning and reminder of platform rules.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono font-bold text-amber-400">TIER 2</span>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-400 font-semibold">Temporary Ban</span>
                  </div>
                  <h4 className="text-white font-semibold text-sm">24h to 7-Day Ban</h4>
                  <p className="text-xs text-muted-foreground">
                    Repeated rule violations, mild harassment, or excessive skipping trigger temporary network bans lasting 1 to 7 days.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-destructive/10 border border-destructive/30 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono font-bold text-destructive">TIER 3</span>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-destructive/20 text-destructive font-semibold">Permanent Ban</span>
                  </div>
                  <h4 className="text-white font-semibold text-sm">Irrevocable Blacklist</h4>
                  <p className="text-xs text-muted-foreground">
                    Nudity, sexual acts, hate speech, threats, or minors trigger permanent salted IP hash bans and network blacklist.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Section 6: Appeals */}
          <section className="bg-card/40 backdrop-blur-xl border border-white/10 rounded-2xl p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-3 text-white">
              <div className="w-10 h-10 rounded-xl bg-accent/15 border border-accent/40 flex items-center justify-center text-accent">
                <HelpCircle className="w-5 h-5" />
              </div>
              <h2 className="text-xl sm:text-2xl font-bold">6. Ban Appeals &amp; Inquiries</h2>
            </div>
            <div className="text-sm text-muted-foreground leading-relaxed space-y-3">
              <p>
                If you believe your connection was banned in error, you have the right to submit an appeal.
                Please contact our Trust and Safety team with details regarding the incident:
              </p>
              <div className="p-4 rounded-xl bg-white/5 border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/30 flex items-center justify-center text-primary">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground font-mono">Trust &amp; Safety Appeals</p>
                    <a
                      href="mailto:support@nexus-random.online"
                      className="text-sm sm:text-base font-semibold text-white hover:text-primary transition-colors font-mono"
                    >
                      support@nexus-random.online
                    </a>
                  </div>
                </div>
                <div className="text-xs text-muted-foreground sm:text-right font-mono">
                  Include: <span className="text-primary">Approximate time of session</span>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* Footer Navigation */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-primary" />
            <span>&copy; 2025 NexusRandom. All rights reserved.</span>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
            <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/guidelines" className="text-white hover:text-primary transition-colors">Community Guidelines</Link>
          </div>
        </div>
      </main>
    </div>
  );
}
