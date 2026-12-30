import { Link } from "wouter";
import { Shield, Lock, EyeOff, Cookie, Server, Database, UserX, Scale, Mail, Info, CheckCircle2 } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { PageHead } from "@/components/page-head";
import { STATIC_ROUTE_META } from "@/lib/seo";

export default function Privacy() {
  const meta = STATIC_ROUTE_META["/privacy"];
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
            <Lock className="w-3.5 h-3.5" />
            <span>Data Transparency</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
            Privacy <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Policy</span>
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground max-w-2xl">
            At NexusRandom (<span className="text-white font-mono">nexus-random.online</span>), your privacy is foundational.
            Learn how we handle data, maintain zero-login anonymity, and safeguard user security.
          </p>
          <p className="text-xs text-muted-foreground font-mono">
            Effective Date: <span className="text-white font-semibold">September 2025</span>
          </p>
        </div>

        {/* Highlight Banner: Anonymity by Design */}
        <div className="mb-8 p-4 sm:p-5 rounded-2xl bg-card/40 border border-primary/30 backdrop-blur-xl flex items-start gap-3.5 shadow-[0_0_20px_rgba(0,255,255,0.1)]">
          <EyeOff className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
          <div className="text-xs sm:text-sm text-muted-foreground space-y-1">
            <p className="text-white font-semibold">Anonymity by Architecture</p>
            <p>
              NexusRandom requires no user account, registration, or email. We never store live video or audio streams on our servers.
              All video connections occur peer-to-peer using encrypted WebRTC protocol.
            </p>
          </div>
        </div>

        {/* Content Sections */}
        <div className="space-y-8 sm:space-y-10">
          {/* Section 1 */}
          <section className="bg-card/40 backdrop-blur-xl border border-white/10 rounded-2xl p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-lg bg-primary/15 border border-primary/30 text-primary text-xs font-mono font-bold flex items-center justify-center">1</span>
              <h2 className="text-xl sm:text-2xl font-bold text-white">Introduction</h2>
            </div>
            <div className="text-sm text-muted-foreground leading-relaxed space-y-3">
              <p>
                This Privacy Policy outlines how NexusRandom (&ldquo;we&rdquo;, &ldquo;us&rdquo;, or &ldquo;our&rdquo;) operates
                the platform at <span className="text-white font-mono">nexus-random.online</span>. We are committed to transparency,
                data minimization, and compliance with privacy standards including the General Data Protection Regulation (GDPR),
                the California Consumer Privacy Act (CCPA), and Google AdSense publisher privacy policies.
              </p>
              <p>
                By using our service, you agree to the collection and use of technical information in accordance with this policy.
              </p>
            </div>
          </section>

          {/* Section 2 */}
          <section className="bg-card/40 backdrop-blur-xl border border-white/10 rounded-2xl p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-lg bg-primary/15 border border-primary/30 text-primary text-xs font-mono font-bold flex items-center justify-center">2</span>
              <h2 className="text-xl sm:text-2xl font-bold text-white">Information We Collect</h2>
            </div>
            <div className="text-sm text-muted-foreground leading-relaxed space-y-4">
              <div className="p-4 rounded-xl bg-destructive/10 border border-destructive/20 text-xs sm:text-sm text-white space-y-1">
                <span className="font-semibold text-destructive block">What We Do NOT Collect:</span>
                <p className="text-muted-foreground">
                  We do <strong className="text-white">NOT</strong> collect personal identification information such as names, email addresses,
                  phone numbers, postal addresses, government IDs, credit card details, or social media profiles. We do not maintain user accounts.
                </p>
              </div>

              <div className="space-y-3">
                <h3 className="text-base font-semibold text-white">What Technical Information We Collect:</h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 space-y-1.5">
                    <div className="text-primary font-mono font-semibold text-xs flex items-center gap-1.5">
                      <Lock className="w-3.5 h-3.5" /> Anonymized IP Hashes
                    </div>
                    <p className="text-xs text-muted-foreground">
                      We do not store IP addresses in plaintext. Incoming IP addresses are cryptographically hashed using a salted SHA-256 algorithm in temporary server memory solely for abuse prevention and ban enforcement.
                    </p>
                  </div>

                  <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 space-y-1.5">
                    <div className="text-primary font-mono font-semibold text-xs flex items-center gap-1.5">
                      <Server className="w-3.5 h-3.5" /> Session Metadata
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Temporary session IDs, connection timestamps, match duration, and user report flags. This data is non-persistent and automatically purged after session completion.
                    </p>
                  </div>

                  <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 space-y-1.5">
                    <div className="text-primary font-mono font-semibold text-xs flex items-center gap-1.5">
                      <Database className="w-3.5 h-3.5" /> Device &amp; Browser Info
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Browser name, operating system, WebRTC capability, screen resolution, and language settings to ensure proper media codec compatibility and optimal video rendering.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Section 3 */}
          <section className="bg-card/40 backdrop-blur-xl border border-white/10 rounded-2xl p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-lg bg-primary/15 border border-primary/30 text-primary text-xs font-mono font-bold flex items-center justify-center">3</span>
              <h2 className="text-xl sm:text-2xl font-bold text-white">Cookies &amp; Local Storage</h2>
            </div>
            <div className="text-sm text-muted-foreground leading-relaxed space-y-3">
              <p>
                NexusRandom utilizes browser <span className="text-white font-medium">Local Storage</span> and cookies strictly
                for functional operation and user preference retention:
              </p>
              <ul className="list-disc list-inside space-y-1.5 text-xs sm:text-sm pl-2">
                <li>
                  <strong className="text-white">Session Preferences:</strong> Remembering camera/microphone mute preferences and interest keywords entered during your browsing session.
                </li>
                <li>
                  <strong className="text-white">Age Verification Consent:</strong> Storing a flag confirming that you have verified that you are 18 years of age or older so you do not have to confirm repeatedly on the same device.
                </li>
                <li>
                  <strong className="text-white">Cookie Consent Preferences:</strong> Recording your choices regarding essential vs. analytical cookie settings.
                </li>
              </ul>
              <p className="text-xs text-muted-foreground">
                You can configure your browser to reject cookies or clear local storage at any time; however, doing so may require you to re-confirm your age and reset preferences on your next visit.
              </p>
            </div>
          </section>

          {/* Section 4 */}
          <section className="bg-card/40 backdrop-blur-xl border border-white/10 rounded-2xl p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-lg bg-primary/15 border border-primary/30 text-primary text-xs font-mono font-bold flex items-center justify-center">4</span>
              <h2 className="text-xl sm:text-2xl font-bold text-white">Third-Party Services &amp; Advertising</h2>
            </div>
            <div className="text-sm text-muted-foreground leading-relaxed space-y-4">
              <p>
                We collaborate with select third-party service providers to deliver essential platform functionality,
                analytics, and monetization:
              </p>

              <div className="space-y-3">
                <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-1.5">
                  <h3 className="text-white font-semibold text-sm flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-primary" />
                    Google AdSense
                  </h3>
                  <p className="text-xs sm:text-sm text-muted-foreground">
                    We use Google AdSense to serve advertisements when you visit our website. Google and its partner advertising networks may use cookies (including the DoubleClick cookie) to serve ads based on your prior visits to our site or other websites on the internet.
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Users may opt out of personalized advertising by visiting{" "}
                    <a
                      href="https://www.google.com/settings/ads"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary hover:underline"
                    >
                      Google Ads Settings
                    </a>
                    {" "}or{" "}
                    <a
                      href="https://www.aboutads.info/choices/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary hover:underline"
                    >
                      aboutads.info
                    </a>.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-1.5">
                  <h3 className="text-white font-semibold text-sm flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-accent" />
                    Google Analytics
                  </h3>
                  <p className="text-xs sm:text-sm text-muted-foreground">
                    We use Google Analytics to gather anonymous, aggregated statistical information about website traffic, visitor demographics, device categories, and page views to understand how users interact with our platform. Google Analytics operates with IP anonymization enabled.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-1.5">
                  <h3 className="text-white font-semibold text-sm flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-primary" />
                    WebRTC STUN / TURN Infrastructure
                  </h3>
                  <p className="text-xs sm:text-sm text-muted-foreground">
                    To establish peer-to-peer video connections across Network Address Translation (NAT) firewalls, our platform utilizes STUN and TURN signaling servers. These servers exchange network routing metadata (ICE candidates) to pair your browser with another user. The media stream itself is transmitted peer-to-peer and encrypted end-to-end via DTLS-SRTP.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Section 5 */}
          <section className="bg-card/40 backdrop-blur-xl border border-white/10 rounded-2xl p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-lg bg-primary/15 border border-primary/30 text-primary text-xs font-mono font-bold flex items-center justify-center">5</span>
              <h2 className="text-xl sm:text-2xl font-bold text-white">How We Use Information</h2>
            </div>
            <div className="text-sm text-muted-foreground leading-relaxed space-y-3">
              <p>We use the limited technical information we process strictly for the following purposes:</p>
              <ul className="list-disc list-inside space-y-2 text-xs sm:text-sm pl-2">
                <li><strong className="text-white">Platform Safety &amp; Content Moderation:</strong> Enabling automated safety checks and live moderator interventions to immediately remove unlawful or sexually explicit behavior.</li>
                <li><strong className="text-white">Ban Enforcement:</strong> Comparing incoming hashed network tokens against our safety blocklist to prevent previously banned individuals from re-entering the platform.</li>
                <li><strong className="text-white">Abuse Prevention:</strong> Throttling automated bots, denial-of-service attempts, spam flooding, and malicious exploits.</li>
                <li><strong className="text-white">Service Improvement:</strong> Measuring network match latency, WebRTC packet reliability, and client rendering speeds to enhance user experience.</li>
              </ul>
            </div>
          </section>

          {/* Section 6 */}
          <section className="bg-card/40 backdrop-blur-xl border border-white/10 rounded-2xl p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-lg bg-primary/15 border border-primary/30 text-primary text-xs font-mono font-bold flex items-center justify-center">6</span>
              <h2 className="text-xl sm:text-2xl font-bold text-white">Data Retention</h2>
            </div>
            <div className="text-sm text-muted-foreground leading-relaxed space-y-3">
              <p>
                We adhere to strict data minimization principles:
              </p>
              <ul className="list-disc list-inside space-y-1.5 text-xs sm:text-sm pl-2">
                <li><strong className="text-white">Live Video &amp; Audio:</strong> Ephemeral and peer-to-peer. Zero retention. Streams are never recorded, cached, or archived on our servers.</li>
                <li><strong className="text-white">Session Data:</strong> Matchmaking state and temporary socket tokens are discarded immediately once a chat session disconnects.</li>
                <li><strong className="text-white">Ban Records:</strong> Salted IP hashes associated with rule violations and their associated timestamps are retained solely to enforce safety bans and protect the community from repeat offenders.</li>
              </ul>
            </div>
          </section>

          {/* Section 7 */}
          <section className="bg-card/40 backdrop-blur-xl border border-white/10 rounded-2xl p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-lg bg-primary/15 border border-primary/30 text-primary text-xs font-mono font-bold flex items-center justify-center">7</span>
              <h2 className="text-xl sm:text-2xl font-bold text-white">Data Security</h2>
            </div>
            <div className="text-sm text-muted-foreground leading-relaxed space-y-3">
              <p>
                We implement robust technical and architectural safeguards to protect user security:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-xs">
                  <div className="text-white font-semibold mb-1">Salted SHA-256 Hashing</div>
                  <p className="text-muted-foreground">Network addresses are one-way hashed with dynamic salts so original plaintext IPs are never reconstructible.</p>
                </div>
                <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-xs">
                  <div className="text-white font-semibold mb-1">TLS 1.3 Transport</div>
                  <p className="text-muted-foreground">All client-server signaling traffic is encrypted in transit using industry-standard TLS 1.3 HTTPS.</p>
                </div>
                <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-xs">
                  <div className="text-white font-semibold mb-1">DTLS-SRTP Media</div>
                  <p className="text-muted-foreground">Peer-to-peer video and voice streams are cryptographically secured using DTLS and SRTP protocols.</p>
                </div>
              </div>
            </div>
          </section>

          {/* Section 8 */}
          <section className="bg-card/40 backdrop-blur-xl border border-white/10 rounded-2xl p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-lg bg-primary/15 border border-primary/30 text-primary text-xs font-mono font-bold flex items-center justify-center">8</span>
              <h2 className="text-xl sm:text-2xl font-bold text-white">Children&rsquo;s Privacy</h2>
            </div>
            <div className="text-sm text-muted-foreground leading-relaxed space-y-3">
              <div className="p-3.5 rounded-xl bg-destructive/10 border border-destructive/30 text-destructive text-xs sm:text-sm font-medium flex items-center gap-2.5">
                <UserX className="w-4 h-4 flex-shrink-0" />
                <span>NexusRandom is strictly intended for persons aged 18 and older.</span>
              </div>
              <p>
                Protecting the safety of minors is our utmost priority. NexusRandom does not knowingly solicit or collect data
                from anyone under the age of 18. If you are under 18 years old, do not use this site.
              </p>
              <p>
                If we discover or have reason to suspect that any minor has accessed the service, we take immediate action to sever
                the connection, ban the hashed identifier, and purge any associated temporary metadata. Parents or guardians who believe
                a minor has accessed the platform should contact us immediately at <span className="text-white font-mono">support@nexus-random.online</span>.
              </p>
            </div>
          </section>

          {/* Section 9 */}
          <section className="bg-card/40 backdrop-blur-xl border border-white/10 rounded-2xl p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-lg bg-primary/15 border border-primary/30 text-primary text-xs font-mono font-bold flex items-center justify-center">9</span>
              <h2 className="text-xl sm:text-2xl font-bold text-white">Your Privacy Rights (GDPR &amp; CCPA)</h2>
            </div>
            <div className="text-sm text-muted-foreground leading-relaxed space-y-3">
              <p>
                Depending on your geographic location (including the European Economic Area, the UK, and California),
                you may enjoy specific statutory rights regarding your information:
              </p>
              <ul className="list-disc list-inside space-y-1.5 text-xs sm:text-sm pl-2">
                <li><strong className="text-white">Right of Access:</strong> You may inquire whether we hold any technical metadata associated with your connection.</li>
                <li><strong className="text-white">Right to Erasure (&ldquo;Right to be Forgotten&rdquo;):</strong> You may request the deletion of any stored ban hash or technical record associated with your connection.</li>
                <li><strong className="text-white">Right to Opt-Out (CCPA):</strong> We do not sell personal data. You may opt out of third-party ad tracking via Google Ads Settings.</li>
                <li><strong className="text-white">Right to Non-Discrimination:</strong> We do not discriminate against users who exercise their legal privacy rights.</li>
              </ul>
              <p className="text-xs text-muted-foreground">
                Because we do not collect names or email accounts, requests to inspect or delete data must include your current network identifier so that our hashing function can determine whether matching ban hashes exist in our database.
              </p>
            </div>
          </section>

          {/* Section 10 */}
          <section className="bg-card/40 backdrop-blur-xl border border-white/10 rounded-2xl p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-lg bg-primary/15 border border-primary/30 text-primary text-xs font-mono font-bold flex items-center justify-center">10</span>
              <h2 className="text-xl sm:text-2xl font-bold text-white">Changes to this Privacy Policy</h2>
            </div>
            <div className="text-sm text-muted-foreground leading-relaxed space-y-3">
              <p>
                We may periodically update this Privacy Policy to reflect changes in platform technology, third-party integrations,
                or applicable regulatory guidelines. Any modifications will be posted on this page with an updated &ldquo;Effective Date&rdquo;.
              </p>
              <p>
                We encourage users to review this page regularly to stay informed of our privacy practices.
              </p>
            </div>
          </section>

          {/* Section 11 */}
          <section className="bg-card/40 backdrop-blur-xl border border-white/10 rounded-2xl p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-lg bg-primary/15 border border-primary/30 text-primary text-xs font-mono font-bold flex items-center justify-center">11</span>
              <h2 className="text-xl sm:text-2xl font-bold text-white">Contact Us</h2>
            </div>
            <div className="text-sm text-muted-foreground leading-relaxed space-y-3">
              <p>
                If you have questions, privacy concerns, or data inquiries regarding this policy, please reach out to our team:
              </p>
              <div className="p-4 rounded-xl bg-white/5 border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/30 flex items-center justify-center text-primary">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground font-mono">Privacy &amp; Data Protection Officer</p>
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
            <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
            <Link href="/privacy" className="text-white hover:text-primary transition-colors">Privacy Policy</Link>
            <Link href="/guidelines" className="hover:text-white transition-colors">Community Guidelines</Link>
          </div>
        </div>
      </main>
    </div>
  );
}
