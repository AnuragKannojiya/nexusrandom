import { Link } from "wouter";
import { Shield, AlertTriangle, FileText, Mail } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { PageHead } from "@/components/page-head";
import { STATIC_ROUTE_META } from "@/lib/seo";

export default function Terms() {
  const meta = STATIC_ROUTE_META["/terms"];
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
            <FileText className="w-3.5 h-3.5" />
            <span>Legal Agreement</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
            Terms of <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Service</span>
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground max-w-2xl">
            These Terms of Service govern your access to and use of NexusRandom (<span className="text-white font-mono">nexus-random.online</span>).
            By connecting to our platform, you agree to be bound by these legally binding terms.
          </p>
          <p className="text-xs text-muted-foreground font-mono">
            Last Updated: <span className="text-white font-semibold">September 2025</span>
          </p>
        </div>

        {/* Legal Disclaimer Box */}
        <div className="mb-8 p-4 sm:p-5 rounded-2xl bg-primary/5 border border-primary/20 backdrop-blur-xl flex items-start gap-3.5">
          <Shield className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
          <div className="text-xs sm:text-sm text-muted-foreground space-y-1">
            <p className="text-white font-semibold">Important Notice Regarding Platform Access</p>
            <p>
              NexusRandom is an adult-only, anonymous real-time video and text chat service.
              Users must be at least 18 years old. All sessions are monitored by automated AI detection
              and live moderators to ensure zero tolerance for prohibited content.
            </p>
          </div>
        </div>

        {/* Content Sections */}
        <div className="space-y-8 sm:space-y-10">
          {/* Section 1 */}
          <section className="bg-card/40 backdrop-blur-xl border border-white/10 rounded-2xl p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-lg bg-primary/15 border border-primary/30 text-primary text-xs font-mono font-bold flex items-center justify-center">1</span>
              <h2 className="text-xl sm:text-2xl font-bold text-white">Acceptance of Terms</h2>
            </div>
            <div className="text-sm text-muted-foreground leading-relaxed space-y-3">
              <p>
                By accessing, browsing, or utilizing NexusRandom (accessible at <span className="text-white font-mono">nexus-random.online</span>,
                referred to herein as &ldquo;NexusRandom&rdquo;, &ldquo;the Service&rdquo;, &ldquo;we&rdquo;, &ldquo;our&rdquo;, or &ldquo;us&rdquo;),
                you confirm that you have read, understood, and agreed to be legally bound by these Terms of Service,
                our <Link href="/privacy" className="text-primary hover:underline">Privacy Policy</Link>, and our <Link href="/guidelines" className="text-primary hover:underline">Community Guidelines</Link>.
              </p>
              <p>
                If you do not accept or cannot comply with any portion of these Terms, you must immediately terminate your session
                and discontinue all use of the Service.
              </p>
            </div>
          </section>

          {/* Section 2 */}
          <section className="bg-card/40 backdrop-blur-xl border border-white/10 rounded-2xl p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-lg bg-primary/15 border border-primary/30 text-primary text-xs font-mono font-bold flex items-center justify-center">2</span>
              <h2 className="text-xl sm:text-2xl font-bold text-white">Eligibility</h2>
            </div>
            <div className="text-sm text-muted-foreground leading-relaxed space-y-3">
              <div className="p-3.5 rounded-xl bg-destructive/10 border border-destructive/30 text-destructive text-xs sm:text-sm font-medium flex items-center gap-2.5">
                <AlertTriangle className="w-4 h-4 flex-shrink-0" />
                <span>You must be at least 18 years of age to access or use NexusRandom. No exceptions.</span>
              </div>
              <p>
                NexusRandom is strictly intended for individuals who are 18 years of age or older (or the age of legal majority
                in your jurisdiction, whichever is greater). Minors under the age of 18 are prohibited from accessing, viewing,
                or utilizing any aspect of the platform.
              </p>
              <p>
                By clicking &ldquo;Start Chat&rdquo; or passing through our age-gate verification, you explicitly represent and warrant
                that you are at least 18 years old and possess the legal capacity to enter into this agreement. If we have reason to believe
                that an individual under the age of 18 is using the Service, their access will be terminated immediately, and their
                hashed identifier permanently banned.
              </p>
            </div>
          </section>

          {/* Section 3 */}
          <section className="bg-card/40 backdrop-blur-xl border border-white/10 rounded-2xl p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-lg bg-primary/15 border border-primary/30 text-primary text-xs font-mono font-bold flex items-center justify-center">3</span>
              <h2 className="text-xl sm:text-2xl font-bold text-white">Description of Service</h2>
            </div>
            <div className="text-sm text-muted-foreground leading-relaxed space-y-3">
              <p>
                NexusRandom provides an anonymous, real-time random video and text chat platform that pairs users worldwide
                based on spontaneous matchmaking and optional user-selected interest keywords.
              </p>
              <p>
                The media communication is established directly between user browsers using WebRTC (Web Real-Time Communication)
                protocols. We do not require user accounts, passwords, or personal registrations. Sessions are ephemeral, and peer
                connections terminate completely when either party clicks &ldquo;Next&rdquo;, &ldquo;Stop&rdquo;, or closes their browser tab.
              </p>
            </div>
          </section>

          {/* Section 4 */}
          <section className="bg-card/40 backdrop-blur-xl border border-white/10 rounded-2xl p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-lg bg-primary/15 border border-primary/30 text-primary text-xs font-mono font-bold flex items-center justify-center">4</span>
              <h2 className="text-xl sm:text-2xl font-bold text-white">User Conduct &amp; Prohibited Activities</h2>
            </div>
            <div className="text-sm text-muted-foreground leading-relaxed space-y-3">
              <p>
                To maintain a secure, compliant, and respectful platform, all users must abide by strict behavioral rules.
                You expressly agree that you will NOT engage in, encourage, or facilitate any of the following prohibited activities:
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 space-y-1.5">
                  <div className="flex items-center gap-2 text-white font-semibold text-xs sm:text-sm">
                    <span className="w-2 h-2 rounded-full bg-destructive" />
                    Nudity &amp; Sexual Content
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Zero tolerance for nudity, partial nudity, exposure of genitalia, sexual acts, masturbation, lewd gestures,
                    or sexually suggestive conduct.
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 space-y-1.5">
                  <div className="flex items-center gap-2 text-white font-semibold text-xs sm:text-sm">
                    <span className="w-2 h-2 rounded-full bg-destructive" />
                    Harassment &amp; Hate Speech
                  </div>
                  <p className="text-xs text-muted-foreground">
                    No abusive, degrading, or threatening behavior. Zero tolerance for hate speech, slurs, or discrimination
                    based on race, ethnicity, religion, sexual orientation, disability, or gender.
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 space-y-1.5">
                  <div className="flex items-center gap-2 text-white font-semibold text-xs sm:text-sm">
                    <span className="w-2 h-2 rounded-full bg-destructive" />
                    Illegal Activities &amp; Violence
                  </div>
                  <p className="text-xs text-muted-foreground">
                    No display or promotion of illicit drugs, weapons, violent acts, terrorism, self-harm, or any activity
                    that violates local, national, or international law.
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 space-y-1.5">
                  <div className="flex items-center gap-2 text-white font-semibold text-xs sm:text-sm">
                    <span className="w-2 h-2 rounded-full bg-destructive" />
                    Spam &amp; Commercial Solicitation
                  </div>
                  <p className="text-xs text-muted-foreground">
                    No automated scripts, bots, commercial advertising, affiliate sales links, fraudulent schemes,
                    or repetitive unsolicited messages.
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 space-y-1.5">
                  <div className="flex items-center gap-2 text-white font-semibold text-xs sm:text-sm">
                    <span className="w-2 h-2 rounded-full bg-destructive" />
                    Doxxing &amp; Personal Info Sharing
                  </div>
                  <p className="text-xs text-muted-foreground">
                    No broadcasting, soliciting, or sharing another person&rsquo;s private information, including phone numbers,
                    physical addresses, financial data, or social media handles without consent.
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 space-y-1.5">
                  <div className="flex items-center gap-2 text-white font-semibold text-xs sm:text-sm">
                    <span className="w-2 h-2 rounded-full bg-destructive" />
                    Recording Without Consent
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Recording, screen-capturing, taking screenshots, or rebroadcasting video or audio streams of other users
                    without their explicit, informed consent is strictly forbidden.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Section 5 */}
          <section className="bg-card/40 backdrop-blur-xl border border-white/10 rounded-2xl p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-lg bg-primary/15 border border-primary/30 text-primary text-xs font-mono font-bold flex items-center justify-center">5</span>
              <h2 className="text-xl sm:text-2xl font-bold text-white">Content Monitoring</h2>
            </div>
            <div className="text-sm text-muted-foreground leading-relaxed space-y-3">
              <p className="text-white font-medium">
                All chats on NexusRandom are actively monitored using automated AI systems and human moderators for safety compliance.
              </p>
              <p>
                To maintain regulatory compliance, advertiser trust (including Google AdSense network safety policies), and user protection,
                our platform utilizes automated client and server-side visual heuristics, algorithmic anomaly detection, and human review teams.
                When prohibited conduct or content is detected:
              </p>
              <ul className="list-disc list-inside space-y-1.5 text-xs sm:text-sm pl-2">
                <li>Automated systems may instantly terminate the video session.</li>
                <li>User reports are processed immediately by moderation queues.</li>
                <li>Violating endpoints are flagged for temporary or permanent cryptographic IP bans.</li>
                <li>Severe violations involving child safety or criminal threats are reported to law enforcement agencies immediately.</li>
              </ul>
            </div>
          </section>

          {/* Section 6 */}
          <section className="bg-card/40 backdrop-blur-xl border border-white/10 rounded-2xl p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-lg bg-primary/15 border border-primary/30 text-primary text-xs font-mono font-bold flex items-center justify-center">6</span>
              <h2 className="text-xl sm:text-2xl font-bold text-white">Termination &amp; Bans</h2>
            </div>
            <div className="text-sm text-muted-foreground leading-relaxed space-y-3">
              <p>
                We reserve the right, at our sole discretion, to deny access, terminate active connections, or permanently ban
                any user or network address from the Service without prior notice or explanation.
              </p>
              <p>
                Any violation of these Terms or our Community Guidelines results in immediate revocation of your license to use the Service.
                Bans are enforced using salted, one-way cryptographic SHA-256 IP hashes. Circumventing bans via proxy networks, VPN spoofing,
                or network manipulation is considered a breach of these Terms and may result in permanent network-level blocking.
              </p>
            </div>
          </section>

          {/* Section 7 */}
          <section className="bg-card/40 backdrop-blur-xl border border-white/10 rounded-2xl p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-lg bg-primary/15 border border-primary/30 text-primary text-xs font-mono font-bold flex items-center justify-center">7</span>
              <h2 className="text-xl sm:text-2xl font-bold text-white">Privacy</h2>
            </div>
            <div className="text-sm text-muted-foreground leading-relaxed space-y-3">
              <p>
                Your privacy is paramount. Please review our comprehensive <Link href="/privacy" className="text-primary hover:underline font-medium">Privacy Policy</Link>,
                which details our data handling practices, cookie policies, third-party services (such as Google AdSense and Google Analytics),
                and cryptographic anonymization procedures.
              </p>
              <p>
                By using NexusRandom, you consent to the processing of technical connection metadata and anonymized IP hashes
                as described in our Privacy Policy.
              </p>
            </div>
          </section>

          {/* Section 8 */}
          <section className="bg-card/40 backdrop-blur-xl border border-white/10 rounded-2xl p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-lg bg-primary/15 border border-primary/30 text-primary text-xs font-mono font-bold flex items-center justify-center">8</span>
              <h2 className="text-xl sm:text-2xl font-bold text-white">Intellectual Property</h2>
            </div>
            <div className="text-sm text-muted-foreground leading-relaxed space-y-3">
              <p>
                All software, visual interfaces, graphics, brand logos, code, audio-visual matchmaking systems, and underlying
                technologies of NexusRandom are the exclusive intellectual property of NexusRandom and its licensors, protected by
                copyright, trademark, and other applicable intellectual property laws.
              </p>
              <p>
                You may not decompile, reverse-engineer, copy, distribute, scrape, or create derivative works from any part of our platform
                without explicit prior written consent.
              </p>
            </div>
          </section>

          {/* Section 9 */}
          <section className="bg-card/40 backdrop-blur-xl border border-white/10 rounded-2xl p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-lg bg-primary/15 border border-primary/30 text-primary text-xs font-mono font-bold flex items-center justify-center">9</span>
              <h2 className="text-xl sm:text-2xl font-bold text-white">Disclaimer of Warranties</h2>
            </div>
            <div className="text-sm text-muted-foreground leading-relaxed space-y-3">
              <p className="uppercase text-xs tracking-wider text-muted-foreground font-mono">Provided &ldquo;As-Is&rdquo; and &ldquo;As-Available&rdquo;</p>
              <p>
                NexusRandom is provided without warranties of any kind, whether express, implied, statutory, or otherwise,
                including but not limited to implied warranties of merchantability, fitness for a particular purpose, title,
                and non-infringement.
              </p>
              <p>
                We do not guarantee that the service will be continuous, error-free, secure, or free from harmful components.
                We cannot control and do not endorse the behavior, speech, or content presented by random third-party strangers
                connected via the Service.
              </p>
            </div>
          </section>

          {/* Section 10 */}
          <section className="bg-card/40 backdrop-blur-xl border border-white/10 rounded-2xl p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-lg bg-primary/15 border border-primary/30 text-primary text-xs font-mono font-bold flex items-center justify-center">10</span>
              <h2 className="text-xl sm:text-2xl font-bold text-white">Limitation of Liability</h2>
            </div>
            <div className="text-sm text-muted-foreground leading-relaxed space-y-3">
              <p>
                To the fullest extent permitted by applicable law, in no event shall NexusRandom, its operators, affiliates,
                licensors, employees, or contractors be liable for any indirect, incidental, special, consequential, or punitive damages,
                including without limitation loss of profits, data, goodwill, or personal distress, arising from:
              </p>
              <ul className="list-disc list-inside space-y-1 text-xs sm:text-sm pl-2">
                <li>Your access to, use of, or inability to access or use the Service.</li>
                <li>The conduct, statements, video feeds, or actions of any third-party stranger encountered on the platform.</li>
                <li>Unauthorized access, alteration, or interception of your peer-to-peer transmissions.</li>
              </ul>
            </div>
          </section>

          {/* Section 11 */}
          <section className="bg-card/40 backdrop-blur-xl border border-white/10 rounded-2xl p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-lg bg-primary/15 border border-primary/30 text-primary text-xs font-mono font-bold flex items-center justify-center">11</span>
              <h2 className="text-xl sm:text-2xl font-bold text-white">Changes to Terms</h2>
            </div>
            <div className="text-sm text-muted-foreground leading-relaxed space-y-3">
              <p>
                We reserve the right to revise or replace these Terms at any time to reflect platform enhancements, legal obligations,
                or regulatory requirements. When changes are published, the &ldquo;Last Updated&rdquo; date at the top of this document
                will be revised accordingly.
              </p>
              <p>
                Your continued use of NexusRandom following any modifications constitutes your explicit acceptance of the revised Terms.
              </p>
            </div>
          </section>

          {/* Section 12 */}
          <section className="bg-card/40 backdrop-blur-xl border border-white/10 rounded-2xl p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-lg bg-primary/15 border border-primary/30 text-primary text-xs font-mono font-bold flex items-center justify-center">12</span>
              <h2 className="text-xl sm:text-2xl font-bold text-white">Contact Information</h2>
            </div>
            <div className="text-sm text-muted-foreground leading-relaxed space-y-3">
              <p>
                For questions regarding these Terms of Service, legal inquiries, copyright notices, or general inquiries,
                please contact our legal and support team:
              </p>
              <div className="p-4 rounded-xl bg-white/5 border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/30 flex items-center justify-center text-primary">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground font-mono">Official Support &amp; Legal Desk</p>
                    <a
                      href="mailto:support@nexus-random.online"
                      className="text-sm sm:text-base font-semibold text-white hover:text-primary transition-colors font-mono"
                    >
                      support@nexus-random.online
                    </a>
                  </div>
                </div>
                <div className="text-xs text-muted-foreground sm:text-right font-mono">
                  Domain: <span className="text-primary">nexus-random.online</span>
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
            <Link href="/terms" className="text-white hover:text-primary transition-colors">Terms of Service</Link>
            <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/guidelines" className="hover:text-white transition-colors">Community Guidelines</Link>
          </div>
        </div>
      </main>
    </div>
  );
}
