import { Link } from "wouter";
import {
  Shield, AlertTriangle, Eye, Lock,
  Users, Flag, Heart, Ban, CheckCircle2, Mail, HelpCircle,
  AlertCircle, ShieldAlert, UserCheck, Flame, Scale, ChevronRight
} from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { PageHead } from "@/components/page-head";
import { STATIC_ROUTE_META } from "@/lib/seo";

export default function Safety() {
  const meta = STATIC_ROUTE_META["/safety"];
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
      <main className="flex-1 relative z-10 max-w-5xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Page Hero */}
        <div className="space-y-4 mb-10 sm:mb-14 text-center sm:text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/30 text-primary text-xs font-mono">
            <Shield className="w-3.5 h-3.5" />
            <span>Official Safety Center • Trust &amp; Integrity</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
            NexusRandom <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Safety Center</span>
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground max-w-3xl leading-relaxed">
            Your physical security, mental well-being, and digital dignity are our absolute top priority. Learn how our multi-layered defense architecture protects you 24 hours a day, 7 days a week.
          </p>
        </div>

        <div className="space-y-12 sm:space-y-16">
          {/* Section 1: Safety Overview */}
          <section className="bg-gradient-to-br from-card/60 via-card/40 to-primary/10 backdrop-blur-xl border border-primary/30 rounded-2xl p-6 sm:p-10 space-y-5 shadow-[0_0_30px_rgba(0,255,255,0.08)]">
            <div className="flex items-center gap-3 text-primary">
              <div className="w-12 h-12 rounded-xl bg-primary/15 border border-primary/40 flex items-center justify-center">
                <ShieldAlert className="w-6 h-6 text-primary" />
              </div>
              <div>
                <span className="text-xs font-mono uppercase tracking-widest text-primary/80">Foundational Mandate</span>
                <h2 className="text-2xl sm:text-3xl font-bold text-white">Safety Overview</h2>
              </div>
            </div>

            <div className="text-sm sm:text-base text-muted-foreground leading-relaxed space-y-4">
              <p className="text-white font-semibold text-base sm:text-xl leading-snug">
                Safety is not merely a feature at NexusRandom—it is our #1, non-negotiable operational priority.
              </p>
              <p>
                We believe that spontaneous, borderless human connection is one of the most powerful capabilities of the modern internet. However, an open video network can only flourish when every participant feels completely secure, respected, and in total control of their experience. We operate with a strict zero-tolerance posture toward inappropriate conduct, online harassment, non-consensual sexual acts, hate speech, and any exploitation of individuals.
              </p>
              <p>
                To achieve this, we have engineered an industry-leading defense model combining state-of-the-art computer vision artificial intelligence, round-the-clock trained human moderation personnel, continuous platform monitoring, immediate cryptographic ban enforcement, and frictionless one-click reporting tools. Every technical decision we make is evaluated through a safety-first lens.
              </p>
            </div>

            {/* Quick Metrics */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-white/10">
              <div className="p-3 rounded-xl bg-white/5 text-center">
                <div className="text-primary font-mono font-bold text-lg">24/7/365</div>
                <div className="text-[11px] text-muted-foreground">Human Moderation</div>
              </div>
              <div className="p-3 rounded-xl bg-white/5 text-center">
                <div className="text-accent font-mono font-bold text-lg">&lt;60s</div>
                <div className="text-[11px] text-muted-foreground">Report Triage Time</div>
              </div>
              <div className="p-3 rounded-xl bg-white/5 text-center">
                <div className="text-primary font-mono font-bold text-lg">100%</div>
                <div className="text-[11px] text-muted-foreground">Real-Time AI Vision</div>
              </div>
              <div className="p-3 rounded-xl bg-white/5 text-center">
                <div className="text-accent font-mono font-bold text-lg">Zero</div>
                <div className="text-[11px] text-muted-foreground">Server Video Storage</div>
              </div>
            </div>
          </section>

          {/* Section 2: Our Multi-Layered Safety System */}
          <section className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
              <div>
                <span className="text-xs font-mono uppercase tracking-widest text-primary">Defense-in-Depth</span>
                <h2 className="text-2xl sm:text-3xl font-bold text-white">Our Multi-Layered Safety System</h2>
              </div>
              <p className="text-xs sm:text-sm text-muted-foreground max-w-md">
                Continuous synergy between autonomous AI sentinels, human investigators, and empowered users.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Card 1: AI-Powered Detection */}
              <div className="bg-card/40 backdrop-blur-xl border border-white/10 rounded-2xl p-6 sm:p-7 space-y-4 hover:border-primary/40 transition-colors shadow-[0_0_20px_rgba(0,255,255,0.04)]">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-primary/15 border border-primary/30 flex items-center justify-center text-primary shrink-0">
                    <Eye className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[11px] font-mono uppercase text-primary">Automated Sentinel</span>
                    <h3 className="text-lg font-bold text-white">AI-Powered Detection</h3>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Our advanced artificial intelligence systems continuously analyze video feeds and text messages in real-time to detect and prevent inappropriate content, nudity, harassment, and other policy violations before they impact users. Utilizing edge-optimized neural vision classifiers, video frames are processed in volatile memory. If illicit physical gestures, explicit anatomical exposure, weapons, or hate symbols are identified, the stream is severed in milliseconds without human latency.
                </p>
              </div>

              {/* Card 2: Human Moderation Team */}
              <div className="bg-card/40 backdrop-blur-xl border border-white/10 rounded-2xl p-6 sm:p-7 space-y-4 hover:border-accent/40 transition-colors shadow-[0_0_20px_rgba(168,85,247,0.04)]">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-accent/15 border border-accent/30 flex items-center justify-center text-accent shrink-0">
                    <Users className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[11px] font-mono uppercase text-accent">Human Oversight</span>
                    <h3 className="text-lg font-bold text-white">Human Moderation Team</h3>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Our dedicated team of trained human moderators works around the clock, 24 hours a day, 7 days a week, reviewing flagged content and ensuring platform compliance. Whenever an algorithmic anomaly or an escalated user report flags potential misconduct, our moderation specialists conduct rapid forensic review to confirm policy violations, ban malicious accounts permanently, and coordinate with child protection authorities if necessary.
                </p>
              </div>

              {/* Card 3: User Reporting System */}
              <div className="bg-card/40 backdrop-blur-xl border border-white/10 rounded-2xl p-6 sm:p-7 space-y-4 hover:border-primary/40 transition-colors shadow-[0_0_20px_rgba(0,255,255,0.04)]">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-primary/15 border border-primary/30 flex items-center justify-center text-primary shrink-0">
                    <Flag className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[11px] font-mono uppercase text-primary">Community Empowerment</span>
                    <h3 className="text-lg font-bold text-white">User Reporting System</h3>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Every user has access to our one-click reporting tool during any chat session. Reports are prioritized and reviewed within minutes. Situated prominently on every active call screen, clicking the report button provides instant violation categories (such as nudity, harassment, or underage presence) and disconnects you immediately, ensuring you never have to interact with that offender again.
                </p>
              </div>

              {/* Card 4: Automated Ban Enforcement */}
              <div className="bg-card/40 backdrop-blur-xl border border-white/10 rounded-2xl p-6 sm:p-7 space-y-4 hover:border-accent/40 transition-colors shadow-[0_0_20px_rgba(168,85,247,0.04)]">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-accent/15 border border-accent/30 flex items-center justify-center text-accent shrink-0">
                    <Ban className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[11px] font-mono uppercase text-accent">Accountability Engine</span>
                    <h3 className="text-lg font-bold text-white">Automated Ban Enforcement</h3>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Violations result in immediate action. Our system uses anonymized IP hashing to enforce bans while protecting user privacy. Because incoming network addresses are cryptographically transformed via salted SHA-256 digests in ephemeral cache, bad actors are permanently locked out of our signaling queue across their hardware and network fingerprints without storing their raw personal identity.
                </p>
              </div>
            </div>
          </section>

          {/* Section 3: Safety Tips for Users */}
          <section className="bg-card/40 backdrop-blur-xl border border-white/10 rounded-2xl p-6 sm:p-10 space-y-6">
            <div className="flex items-center gap-3.5 text-primary">
              <div className="w-12 h-12 rounded-xl bg-primary/15 border border-primary/40 flex items-center justify-center">
                <Heart className="w-6 h-6 text-primary" />
              </div>
              <div>
                <span className="text-xs font-mono uppercase tracking-widest text-primary/80">User Empowerment</span>
                <h2 className="text-2xl sm:text-3xl font-bold text-white">Safety Tips for Users</h2>
              </div>
            </div>

            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              While our automated and human defenses block the vast majority of threats, staying vigilant and adopting smart digital habits ensures your video chat experience remains positive and secure. Follow these 10 practical rules:
            </p>

            <div className="space-y-4">
              {/* Tip 1 */}
              <div className="flex gap-4 p-4 rounded-xl bg-white/5 border border-white/10">
                <span className="w-7 h-7 rounded-lg bg-primary/20 border border-primary/40 text-primary font-mono font-bold text-xs flex items-center justify-center shrink-0">1</span>
                <div className="space-y-1">
                  <h3 className="text-sm sm:text-base font-semibold text-white">Never Share Personal Information</h3>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    Keep your real full name, physical home address, workplace, school or university, email address, phone number, and financial data strictly confidential. A stranger online has zero legitimate need for your identifying details.
                  </p>
                </div>
              </div>

              {/* Tip 2 */}
              <div className="flex gap-4 p-4 rounded-xl bg-white/5 border border-white/10">
                <span className="w-7 h-7 rounded-lg bg-primary/20 border border-primary/40 text-primary font-mono font-bold text-xs flex items-center justify-center shrink-0">2</span>
                <div className="space-y-1">
                  <h3 className="text-sm sm:text-base font-semibold text-white">Don&apos;t Show Your Face If Uncomfortable</h3>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    You have total control over your camera feed. You are never forced to reveal your full face. You may angle your camera toward an object, dim your room lighting, or use text chat until you feel completely comfortable with your conversation partner.
                  </p>
                </div>
              </div>

              {/* Tip 3 */}
              <div className="flex gap-4 p-4 rounded-xl bg-white/5 border border-white/10">
                <span className="w-7 h-7 rounded-lg bg-primary/20 border border-primary/40 text-primary font-mono font-bold text-xs flex items-center justify-center shrink-0">3</span>
                <div className="space-y-1">
                  <h3 className="text-sm sm:text-base font-semibold text-white">Use the Report Button Immediately for Violations</h3>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    The moment someone displays inappropriate, sexually explicit, abusive, or menacing behavior, click the red &quot;Report&quot; button right away. Reporting instantly severs the connection and dispatches the incident to our emergency moderation queue.
                  </p>
                </div>
              </div>

              {/* Tip 4 */}
              <div className="flex gap-4 p-4 rounded-xl bg-white/5 border border-white/10">
                <span className="w-7 h-7 rounded-lg bg-primary/20 border border-primary/40 text-primary font-mono font-bold text-xs flex items-center justify-center shrink-0">4</span>
                <div className="space-y-1">
                  <h3 className="text-sm sm:text-base font-semibold text-white">Trust Your Instincts — Skip If Uncomfortable</h3>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    If someone makes you uneasy, asks inappropriate questions, or gives off a strange vibe, do not hesitate. Press &quot;Next&quot; or &quot;Skip&quot; instantly. You do not owe anyone your time, attention, or politeness if you feel uncomfortable.
                  </p>
                </div>
              </div>

              {/* Tip 5 */}
              <div className="flex gap-4 p-4 rounded-xl bg-white/5 border border-white/10">
                <span className="w-7 h-7 rounded-lg bg-primary/20 border border-primary/40 text-primary font-mono font-bold text-xs flex items-center justify-center shrink-0">5</span>
                <div className="space-y-1">
                  <h3 className="text-sm sm:text-base font-semibold text-white">Don&apos;t Respond to Harassment</h3>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    Online trolls, provocateurs, and bullies crave emotional reactions, anger, and arguments. Never engage, yell back, or validate toxic behavior. Simply report the user and skip to a friendly partner.
                  </p>
                </div>
              </div>

              {/* Tip 6 */}
              <div className="flex gap-4 p-4 rounded-xl bg-white/5 border border-white/10">
                <span className="w-7 h-7 rounded-lg bg-primary/20 border border-primary/40 text-primary font-mono font-bold text-xs flex items-center justify-center shrink-0">6</span>
                <div className="space-y-1">
                  <h3 className="text-sm sm:text-base font-semibold text-white">Keep Conversations Respectful</h3>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    Kindness is reciprocal. Treat every stranger with the same dignity and goodwill you wish to receive. Respect differences in cultural backgrounds, nationalities, accents, genders, and beliefs.
                  </p>
                </div>
              </div>

              {/* Tip 7 */}
              <div className="flex gap-4 p-4 rounded-xl bg-white/5 border border-white/10">
                <span className="w-7 h-7 rounded-lg bg-primary/20 border border-primary/40 text-primary font-mono font-bold text-xs flex items-center justify-center shrink-0">7</span>
                <div className="space-y-1">
                  <h3 className="text-sm sm:text-base font-semibold text-white">Remember You Can Disconnect at Any Time</h3>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    You have complete autonomy. Clicking &quot;Stop&quot; or closing your browser immediately closes all peer WebRTC connections. No trace, recording, or audio stream persists after you terminate the session.
                  </p>
                </div>
              </div>

              {/* Tip 8 */}
              <div className="flex gap-4 p-4 rounded-xl bg-white/5 border border-white/10">
                <span className="w-7 h-7 rounded-lg bg-primary/20 border border-primary/40 text-primary font-mono font-bold text-xs flex items-center justify-center shrink-0">8</span>
                <div className="space-y-1">
                  <h3 className="text-sm sm:text-base font-semibold text-white">Don&apos;t Share Social Media Handles</h3>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    Resist the impulse to share your Instagram, Snapchat, Discord, Telegram, or WhatsApp usernames. Moving conversations to third-party messaging apps exposes your personal photos, friends list, and direct contacts to potential stalkers or social engineering scammers.
                  </p>
                </div>
              </div>

              {/* Tip 9 */}
              <div className="flex gap-4 p-4 rounded-xl bg-white/5 border border-white/10">
                <span className="w-7 h-7 rounded-lg bg-primary/20 border border-primary/40 text-primary font-mono font-bold text-xs flex items-center justify-center shrink-0">9</span>
                <div className="space-y-1">
                  <h3 className="text-sm sm:text-base font-semibold text-white">Be Aware of Recording Attempts</h3>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    NexusRandom never records or archives your video calls. However, bad actors outside our platform can attempt to use third-party desktop screen recorders or external cameras. Never do or display anything on camera that you would feel uncomfortable being seen in public.
                  </p>
                </div>
              </div>

              {/* Tip 10 */}
              <div className="flex gap-4 p-4 rounded-xl bg-white/5 border border-white/10">
                <span className="w-7 h-7 rounded-lg bg-primary/20 border border-primary/40 text-primary font-mono font-bold text-xs flex items-center justify-center shrink-0">10</span>
                <div className="space-y-1">
                  <h3 className="text-sm sm:text-base font-semibold text-white">Contact Support for Serious Concerns</h3>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    If you encounter illegal material, child exploitation attempts, blackmail, or credible threats of real-world harm, do not keep it to yourself. Report it inside the platform and promptly email our specialized safety team at{" "}
                    <a href="mailto:safety@nexus-random.online" className="text-primary hover:underline font-mono">
                      safety@nexus-random.online
                    </a>.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Section 4: For Parents & Guardians */}
          <section className="bg-gradient-to-br from-card/60 via-card/40 to-destructive/10 backdrop-blur-xl border border-destructive/30 rounded-2xl p-6 sm:p-10 space-y-6">
            <div className="flex items-center gap-3.5 text-destructive">
              <div className="w-12 h-12 rounded-xl bg-destructive/15 border border-destructive/40 flex items-center justify-center">
                <AlertTriangle className="w-6 h-6 text-destructive" />
              </div>
              <div>
                <span className="text-xs font-mono uppercase tracking-widest text-destructive/80">Child Safety Directive</span>
                <h2 className="text-2xl sm:text-3xl font-bold text-white">For Parents &amp; Guardians</h2>
              </div>
            </div>

            <div className="text-sm sm:text-base text-muted-foreground leading-relaxed space-y-4">
              <div className="p-4 rounded-xl bg-destructive/15 border border-destructive/30 text-white space-y-2">
                <span className="font-bold text-sm sm:text-base text-destructive flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  STRICT AGE REQUIREMENT: NEXUSRANDOM IS EXCLUSIVELY FOR USERS 18 AND OLDER
                </span>
                <p className="text-xs sm:text-sm text-muted-foreground">
                  NexusRandom is legally restricted to adults aged 18 years and older. We do not knowingly permit minors, adolescents, or children on our platform under any circumstances. Age verification confirmation is mandatory before any user can enter the chat stream.
                </p>
              </div>

              <p>
                Protecting children in the digital landscape is our deepest ethical and legal responsibility. We comply strictly with the Children&apos;s Online Privacy Protection Act (COPPA), the European Union General Data Protection Regulation (GDPR Article 8), and the UK Age Appropriate Design Code. Any detected presence of a minor on NexusRandom triggers an immediate session cutoff, an automatic device ban, and review by human moderators.
              </p>

              <div className="space-y-3 pt-2">
                <h3 className="text-base font-bold text-white">Actionable Steps Parents Can Take:</h3>
                <ul className="space-y-2 text-xs sm:text-sm text-muted-foreground list-disc pl-5">
                  <li>
                    <strong className="text-white">Domain-Level Router Filtering:</strong> Add <span className="font-mono text-primary">nexus-random.online</span> to your home Wi-Fi router&apos;s parental blacklist to block all network devices from loading the platform.
                  </li>
                  <li>
                    <strong className="text-white">Install Device Parental Control Software:</strong> Use reputable monitoring tools such as Google Family Link, Apple Screen Time, Bark, Net Nanny, or Qustodio to restrict browser access on your child&apos;s phone, tablet, and PC.
                  </li>
                  <li>
                    <strong className="text-white">Have Open Conversations About Anonymous Chat:</strong> Discuss the serious risks associated with anonymous video platforms with teens, emphasizing why platforms like NexusRandom are strictly designed for mature adults.
                  </li>
                  <li>
                    <strong className="text-white">Report Suspected Minors:</strong> If you believe a minor has accessed NexusRandom or if you suspect someone on the platform is underage, please notify us immediately at{" "}
                    <a href="mailto:safety@nexus-random.online" className="text-primary hover:underline font-mono">
                      safety@nexus-random.online
                    </a>. We will take immediate investigative and banning action.
                  </li>
                </ul>
              </div>
            </div>
          </section>

          {/* Section 5: Our Zero-Tolerance Policies */}
          <section className="bg-card/40 backdrop-blur-xl border border-white/10 rounded-2xl p-6 sm:p-10 space-y-6">
            <div className="flex items-center gap-3.5 text-accent">
              <div className="w-12 h-12 rounded-xl bg-accent/15 border border-accent/40 flex items-center justify-center">
                <Scale className="w-6 h-6 text-accent" />
              </div>
              <div>
                <span className="text-xs font-mono uppercase tracking-widest text-accent/80">Platform Governance</span>
                <h2 className="text-2xl sm:text-3xl font-bold text-white">Our Zero-Tolerance Policies</h2>
              </div>
            </div>

            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              We maintain an uncompromising, zero-tolerance standard against behaviors that threaten the safety, dignity, or legal rights of our users. Committing any of the following offenses results in an immediate, permanent, irreversible network ban:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-5 rounded-xl bg-destructive/10 border border-destructive/20 space-y-2">
                <h3 className="text-sm sm:text-base font-bold text-destructive flex items-center gap-2">
                  <Ban className="w-4 h-4 shrink-0" />
                  Child Sexual Exploitation &amp; Abuse (CSAE / CSAM)
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  Zero tolerance. Any imagery, grooming attempts, solicitation, or depiction involving minors will result in an immediate permanent ban, preservation of forensic artifacts, and automatic statutory reporting to the National Center for Missing &amp; Exploited Children (NCMEC) and law enforcement authorities worldwide.
                </p>
              </div>

              <div className="p-5 rounded-xl bg-white/5 border border-white/10 space-y-2">
                <h3 className="text-sm sm:text-base font-bold text-white flex items-center gap-2">
                  <Ban className="w-4 h-4 text-accent shrink-0" />
                  Nudity &amp; Sexually Explicit Conduct
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  NexusRandom is not an adult webcam service. Public nudity, exposed genitalia, masturbation, sexual acts, erotic toys, or pornographic broadcasts are strictly prohibited and immediately blacklisted by our computer vision filters.
                </p>
              </div>

              <div className="p-5 rounded-xl bg-white/5 border border-white/10 space-y-2">
                <h3 className="text-sm sm:text-base font-bold text-white flex items-center gap-2">
                  <Ban className="w-4 h-4 text-primary shrink-0" />
                  Hate Speech &amp; Discriminatory Abuse
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  Attacking, demeaning, or vilifying individuals on the basis of race, ethnicity, nationality, religion, sexual orientation, gender identity, disability, or age is forbidden. Displaying swastikas, extremist iconography, or hate banners triggers instant removal.
                </p>
              </div>

              <div className="p-5 rounded-xl bg-white/5 border border-white/10 space-y-2">
                <h3 className="text-sm sm:text-base font-bold text-white flex items-center gap-2">
                  <Ban className="w-4 h-4 text-accent shrink-0" />
                  Threats, Doxxing &amp; Cyberbullying
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  Threatening physical violence, extortion, blackmail, releasing private personal information (doxxing), or sustained verbal harassment will not be tolerated. We cooperate with law enforcement in cases of active criminal threats.
                </p>
              </div>

              <div className="p-5 rounded-xl bg-white/5 border border-white/10 space-y-2">
                <h3 className="text-sm sm:text-base font-bold text-white flex items-center gap-2">
                  <Ban className="w-4 h-4 text-primary shrink-0" />
                  Illegal Goods, Narcotics &amp; Weapons
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  Displaying illegal drugs, controlled substances, firearms, explosives, or coordinating unlawful transactions on camera is strictly banned.
                </p>
              </div>

              <div className="p-5 rounded-xl bg-white/5 border border-white/10 space-y-2">
                <h3 className="text-sm sm:text-base font-bold text-white flex items-center gap-2">
                  <Ban className="w-4 h-4 text-accent shrink-0" />
                  Commercial Spam, Phishing &amp; Automated Bots
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  Running automated bots, broadcast scripts, commercial advertisements, affiliate marketing links, cryptocurrency schemes, or deceptive phishing redirects is strictly prohibited.
                </p>
              </div>
            </div>
          </section>

          {/* Section 6: How to Report */}
          <section className="bg-card/40 backdrop-blur-xl border border-white/10 rounded-2xl p-6 sm:p-10 space-y-6">
            <div className="flex items-center gap-3.5 text-primary">
              <div className="w-12 h-12 rounded-xl bg-primary/15 border border-primary/40 flex items-center justify-center">
                <Flag className="w-6 h-6 text-primary" />
              </div>
              <div>
                <span className="text-xs font-mono uppercase tracking-widest text-primary/80">Step-by-Step Walkthrough</span>
                <h2 className="text-2xl sm:text-3xl font-bold text-white">How to Report a Violation</h2>
              </div>
            </div>

            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              Our reporting flow is designed to be instantaneous and protective. Here is exactly what happens when you report a rule-breaker:
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="p-5 rounded-xl bg-white/5 border border-white/10 space-y-2 flex flex-col justify-between">
                <div className="space-y-2">
                  <span className="w-8 h-8 rounded-lg bg-primary/20 border border-primary/30 text-primary font-mono font-bold text-sm flex items-center justify-center">01</span>
                  <h3 className="text-sm font-bold text-white">Locate the Button</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Click the red &quot;Report&quot; button situated prominently at the top right of the video window during an active chat session.
                  </p>
                </div>
                <div className="text-[11px] font-mono text-primary pt-2">Available 100% of the call</div>
              </div>

              <div className="p-5 rounded-xl bg-white/5 border border-white/10 space-y-2 flex flex-col justify-between">
                <div className="space-y-2">
                  <span className="w-8 h-8 rounded-lg bg-accent/20 border border-accent/30 text-accent font-mono font-bold text-sm flex items-center justify-center">02</span>
                  <h3 className="text-sm font-bold text-white">Select Category</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Choose the violation category that matches the incident: Nudity/Explicit Content, Harassment/Bullying, Minor Concern, or Spam/Bots.
                  </p>
                </div>
                <div className="text-[11px] font-mono text-accent pt-2">Structured triage</div>
              </div>

              <div className="p-5 rounded-xl bg-white/5 border border-white/10 space-y-2 flex flex-col justify-between">
                <div className="space-y-2">
                  <span className="w-8 h-8 rounded-lg bg-primary/20 border border-primary/30 text-primary font-mono font-bold text-sm flex items-center justify-center">03</span>
                  <h3 className="text-sm font-bold text-white">Optional Context</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Optionally add brief clarifying details to help our moderation team expedite investigative verification and device action.
                  </p>
                </div>
                <div className="text-[11px] font-mono text-primary pt-2">Optional notes</div>
              </div>

              <div className="p-5 rounded-xl bg-white/5 border border-white/10 space-y-2 flex flex-col justify-between">
                <div className="space-y-2">
                  <span className="w-8 h-8 rounded-lg bg-accent/20 border border-accent/30 text-accent font-mono font-bold text-sm flex items-center justify-center">04</span>
                  <h3 className="text-sm font-bold text-white">Instant Sever &amp; Triage</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    The call terminates instantly. You are immediately uncoupled from the offender and returned to matchmaking, while the report enters the review desk.
                  </p>
                </div>
                <div className="text-[11px] font-mono text-accent pt-2">Zero contact resumed</div>
              </div>
            </div>
          </section>

          {/* Section 7: Contact Safety Team */}
          <section className="bg-gradient-to-br from-card/60 via-card/40 to-primary/10 backdrop-blur-xl border border-primary/30 rounded-2xl p-6 sm:p-10 space-y-6">
            <div className="flex items-center gap-3.5 text-primary">
              <div className="w-12 h-12 rounded-xl bg-primary/15 border border-primary/40 flex items-center justify-center">
                <Mail className="w-6 h-6 text-primary" />
              </div>
              <div>
                <span className="text-xs font-mono uppercase tracking-widest text-primary/80">Direct Escalation Channel</span>
                <h2 className="text-2xl sm:text-3xl font-bold text-white">Contact Safety Team</h2>
              </div>
            </div>

            <div className="text-sm sm:text-base text-muted-foreground leading-relaxed space-y-4">
              <p>
                Our specialized trust and safety division is on standby to assist with urgent safety reports, legal inquiries, and parental concerns:
              </p>
              <div className="p-5 rounded-xl bg-white/5 border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="text-xs font-mono text-muted-foreground">Emergency Safety &amp; Legal Desk:</div>
                  <a
                    href="mailto:safety@nexus-random.online"
                    className="text-lg sm:text-xl font-bold text-primary hover:underline font-mono"
                  >
                    safety@nexus-random.online
                  </a>
                </div>
                <div className="text-xs text-muted-foreground sm:text-right">
                  Priority Response: <span className="text-white font-semibold">Triage within 1-2 hours</span>
                </div>
              </div>
              <p className="text-xs text-muted-foreground">
                For non-urgent technical questions or general account inquiries, you can also reach us at{" "}
                <a href="mailto:support@nexus-random.online" className="text-accent hover:underline font-mono">
                  support@nexus-random.online
                </a>.
              </p>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}