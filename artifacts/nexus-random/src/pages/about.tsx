import { Link } from "wouter";
import {
  Video, Shield, Zap, Lock, Globe, Users, Server,
  Cpu, Activity, CheckCircle2, Mail, Heart, Sparkles, Eye,
  Layers, ChevronRight, HelpCircle
} from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { PageHead } from "@/components/page-head";
import { STATIC_ROUTE_META } from "@/lib/seo";

export default function About() {
  const meta = STATIC_ROUTE_META["/about"];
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
            <Sparkles className="w-3.5 h-3.5" />
            <span>Next-Generation P2P Video Platform</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
            Connecting Humanity Through <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Decentralized Video</span>
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground max-w-3xl leading-relaxed">
            NexusRandom is an innovative, privacy-first random video and text chat platform engineered to facilitate authentic human connections across the globe. By marrying cutting-edge WebRTC streaming with continuous artificial intelligence moderation, we provide a modern, safe alternative to legacy chat networks.
          </p>
        </div>

        {/* Platform Highlights / Stats Grid */}
        <section aria-label="Platform Stats" className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-12 sm:mb-16">
          <div className="bg-card/40 backdrop-blur-xl border border-white/10 rounded-2xl p-4 sm:p-5 text-center space-y-1 shadow-[0_0_20px_rgba(0,255,255,0.05)] hover:border-primary/40 transition-colors">
            <div className="text-2xl sm:text-3xl font-extrabold text-primary font-mono drop-shadow-[0_0_12px_rgba(0,255,255,0.4)]">190+</div>
            <div className="text-xs sm:text-sm font-medium text-white">Countries Reached</div>
            <p className="text-[11px] text-muted-foreground hidden sm:block">Fostering global intercultural dialogue</p>
          </div>
          <div className="bg-card/40 backdrop-blur-xl border border-white/10 rounded-2xl p-4 sm:p-5 text-center space-y-1 shadow-[0_0_20px_rgba(168,85,247,0.05)] hover:border-accent/40 transition-colors">
            <div className="text-2xl sm:text-3xl font-extrabold text-accent font-mono drop-shadow-[0_0_12px_rgba(168,85,247,0.4)]">0</div>
            <div className="text-xs sm:text-sm font-medium text-white">Server Video Storage</div>
            <p className="text-[11px] text-muted-foreground hidden sm:block">Pure P2P encrypted media pipelines</p>
          </div>
          <div className="bg-card/40 backdrop-blur-xl border border-white/10 rounded-2xl p-4 sm:p-5 text-center space-y-1 shadow-[0_0_20px_rgba(0,255,255,0.05)] hover:border-primary/40 transition-colors">
            <div className="text-2xl sm:text-3xl font-extrabold text-primary font-mono drop-shadow-[0_0_12px_rgba(0,255,255,0.4)]">&lt;100ms</div>
            <div className="text-xs sm:text-sm font-medium text-white">Average Latency</div>
            <p className="text-[11px] text-muted-foreground hidden sm:block">Optimized STUN &amp; TURN routing</p>
          </div>
          <div className="bg-card/40 backdrop-blur-xl border border-white/10 rounded-2xl p-4 sm:p-5 text-center space-y-1 shadow-[0_0_20px_rgba(168,85,247,0.05)] hover:border-accent/40 transition-colors">
            <div className="text-2xl sm:text-3xl font-extrabold text-accent font-mono drop-shadow-[0_0_12px_rgba(168,85,247,0.4)]">24/7</div>
            <div className="text-xs sm:text-sm font-medium text-white">Active Moderation</div>
            <p className="text-[11px] text-muted-foreground hidden sm:block">AI and human safety oversight</p>
          </div>
        </section>

        <div className="space-y-12 sm:space-y-16">
          {/* Section 1: Our Mission */}
          <section className="bg-gradient-to-br from-card/60 via-card/40 to-primary/5 backdrop-blur-xl border border-primary/30 rounded-2xl p-6 sm:p-10 space-y-6 shadow-[0_0_30px_rgba(0,255,255,0.08)]">
            <div className="flex items-center gap-3.5 text-primary">
              <div className="w-12 h-12 rounded-xl bg-primary/15 border border-primary/40 flex items-center justify-center">
                <Heart className="w-6 h-6 text-primary" />
              </div>
              <div>
                <span className="text-xs font-mono uppercase tracking-widest text-primary/80">Foundational Purpose</span>
                <h2 className="text-2xl sm:text-3xl font-bold text-white">Our Mission</h2>
              </div>
            </div>

            <div className="text-sm sm:text-base text-muted-foreground leading-relaxed space-y-4">
              <p className="text-white font-medium text-base sm:text-lg">
                At NexusRandom, our core mission is to dissolve physical, cultural, and socioeconomic borders by enabling authentic, serendipitous human interactions between individuals anywhere in the world.
              </p>
              <p>
                In an era dominated by hyper-curated social feeds, commercial algorithms, and insulated echo chambers, genuine spontaneous conversation has become an endangered art form. NexusRandom revives the wonder of unpredictable social discovery. We believe that when two strangers from completely different walks of life connect face-to-face without pretense, barriers crumble, empathy expands, and people discover how much they truly share in common.
              </p>
              <p>
                NexusRandom was conceptualized and developed as a direct, uncompromising response to the systemic shortcomings of legacy random video chat services. For over a decade, early chat platforms struggled with toxicity, rampant adult content, predatory behavior, intrusive data collection, and unstable peer connections. We engineered NexusRandom from the ground up to establish a safer, dignified, and architecturally resilient digital commons.
              </p>
              <p>
                Whether you are practicing a foreign language with a native speaker across the ocean, debating world cinema with a cinephile on another continent, or simply seeking warm company during quiet hours, NexusRandom is your gateway to the planet. We stand for an open internet that respects personal privacy, champions human dignity, and ensures every participant feels safe and empowered.
              </p>
            </div>
          </section>

          {/* Section 2: What Makes Us Different */}
          <section className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
              <div>
                <span className="text-xs font-mono uppercase tracking-widest text-primary">Core Advantages</span>
                <h2 className="text-2xl sm:text-3xl font-bold text-white">What Makes Us Different</h2>
              </div>
              <p className="text-xs sm:text-sm text-muted-foreground max-w-md">
                Six architectural and philosophical pillars that set NexusRandom apart from legacy chat sites.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {/* Card 1: Advanced AI Safety */}
              <div className="bg-card/40 backdrop-blur-xl border border-white/10 rounded-2xl p-6 space-y-3 hover:border-primary/50 transition-all duration-300 hover:shadow-[0_0_20px_rgba(0,255,255,0.15)] flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="w-10 h-10 rounded-xl bg-primary/15 border border-primary/30 flex items-center justify-center text-primary">
                    <Shield className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-white">Advanced AI Safety</h3>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    AI-powered content moderation running 24/7. Sophisticated computer vision and text analysis models continuously evaluate media streams in real time to intercept and neutralize inappropriate content, nudity, harassment, and policy violations within milliseconds before they can ever reach your screen.
                  </p>
                </div>
                <div className="pt-2 text-xs font-mono text-primary flex items-center gap-1">
                  <span>Zero-delay detection</span>
                  <ChevronRight className="w-3 h-3" />
                </div>
              </div>

              {/* Card 2: WebRTC Technology */}
              <div className="bg-card/40 backdrop-blur-xl border border-white/10 rounded-2xl p-6 space-y-3 hover:border-accent/50 transition-all duration-300 hover:shadow-[0_0_20px_rgba(168,85,247,0.15)] flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="w-10 h-10 rounded-xl bg-accent/15 border border-accent/30 flex items-center justify-center text-accent">
                    <Zap className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-white">WebRTC Technology</h3>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    Peer-to-peer encrypted video, no server recording. All audio and visual communication streams travel directly between peer web browsers via DTLS-SRTP cryptographic tunnels. No centralized server captures, records, saves, or replays your private video calls.
                  </p>
                </div>
                <div className="pt-2 text-xs font-mono text-accent flex items-center gap-1">
                  <span>Direct browser-to-browser</span>
                  <ChevronRight className="w-3 h-3" />
                </div>
              </div>

              {/* Card 3: Interest Matching */}
              <div className="bg-card/40 backdrop-blur-xl border border-white/10 rounded-2xl p-6 space-y-3 hover:border-primary/50 transition-all duration-300 hover:shadow-[0_0_20px_rgba(0,255,255,0.15)] flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="w-10 h-10 rounded-xl bg-primary/15 border border-primary/30 flex items-center justify-center text-primary">
                    <Users className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-white">Interest Matching</h3>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    Smart algorithm matching users by shared interests. Rather than facing total randomness, users can enter topic tags such as gaming, music, coding, art, or language practice. Our signaling mesh pairs you with kindred spirits who share your exact hobbies and conversational curiosities.
                  </p>
                </div>
                <div className="pt-2 text-xs font-mono text-primary flex items-center gap-1">
                  <span>Customizable tags</span>
                  <ChevronRight className="w-3 h-3" />
                </div>
              </div>

              {/* Card 4: Privacy First */}
              <div className="bg-card/40 backdrop-blur-xl border border-white/10 rounded-2xl p-6 space-y-3 hover:border-accent/50 transition-all duration-300 hover:shadow-[0_0_20px_rgba(168,85,247,0.15)] flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="w-10 h-10 rounded-xl bg-accent/15 border border-accent/30 flex items-center justify-center text-accent">
                    <Lock className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-white">Privacy First</h3>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    No accounts, no data storage, IP hashing. We never demand your email, real name, telephone number, or billing information. Incoming IP addresses are cryptographically hashed using salted SHA-256 algorithms in temporary server memory solely for abuse enforcement, keeping your identity private.
                  </p>
                </div>
                <div className="pt-2 text-xs font-mono text-accent flex items-center gap-1">
                  <span>100% Account-free</span>
                  <ChevronRight className="w-3 h-3" />
                </div>
              </div>

              {/* Card 5: Global Network */}
              <div className="bg-card/40 backdrop-blur-xl border border-white/10 rounded-2xl p-6 space-y-3 hover:border-primary/50 transition-all duration-300 hover:shadow-[0_0_20px_rgba(0,255,255,0.15)] flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="w-10 h-10 rounded-xl bg-primary/15 border border-primary/30 flex items-center justify-center text-primary">
                    <Globe className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-white">Global Network</h3>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    Users from 190+ countries, low-latency connections. With edge-distributed signaling nodes and intelligent TURN fallback relay infrastructure strategically positioned worldwide, NexusRandom delivers smooth, jitter-free video matches whether you are connecting across town or across oceans.
                  </p>
                </div>
                <div className="pt-2 text-xs font-mono text-primary flex items-center gap-1">
                  <span>Worldwide edge routing</span>
                  <ChevronRight className="w-3 h-3" />
                </div>
              </div>

              {/* Card 6: Community Standards */}
              <div className="bg-card/40 backdrop-blur-xl border border-white/10 rounded-2xl p-6 space-y-3 hover:border-accent/50 transition-all duration-300 hover:shadow-[0_0_20px_rgba(168,85,247,0.15)] flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="w-10 h-10 rounded-xl bg-accent/15 border border-accent/30 flex items-center justify-center text-accent">
                    <Activity className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-white">Community Standards</h3>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    Strict guidelines enforced by both AI and human moderators. We maintain a non-negotiable zero-tolerance policy against hate speech, harassment, explicit conduct, and illegal behavior. Violators face immediate and unyielding device and network bans to protect our community members.
                  </p>
                </div>
                <div className="pt-2 text-xs font-mono text-accent flex items-center gap-1">
                  <span>Zero-tolerance enforcement</span>
                  <ChevronRight className="w-3 h-3" />
                </div>
              </div>
            </div>
          </section>

          {/* Section 3: Our Technology Stack */}
          <section className="bg-card/40 backdrop-blur-xl border border-white/10 rounded-2xl p-6 sm:p-10 space-y-8">
            <div className="flex items-center gap-3.5 text-primary">
              <div className="w-12 h-12 rounded-xl bg-primary/15 border border-primary/40 flex items-center justify-center">
                <Cpu className="w-6 h-6 text-primary" />
              </div>
              <div>
                <span className="text-xs font-mono uppercase tracking-widest text-primary/80">Engineering Architecture</span>
                <h2 className="text-2xl sm:text-3xl font-bold text-white">Our Technology</h2>
              </div>
            </div>

            <div className="text-sm sm:text-base text-muted-foreground leading-relaxed space-y-4">
              <p>
                NexusRandom is built on a resilient, modern web communications stack engineered to maximize throughput, minimize latency, and guarantee uncompromising security. By offloading real-time media transit to peer-to-peer protocols, we eliminate centralized bottlenecks and preserve user privacy.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-5 rounded-xl bg-white/5 border border-white/10 space-y-2">
                <div className="flex items-center gap-2 text-primary font-bold text-sm sm:text-base">
                  <Layers className="w-4 h-4" />
                  <span>WebRTC Peer-to-Peer Protocol</span>
                </div>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  Web Real-Time Communication (WebRTC) is the gold standard for browser-native audio and video streaming. It allows two browsers to transmit high-definition video directly to one another without third-party plugins, enabling crisp 720p/1080p feeds with minimal packet loss.
                </p>
              </div>

              <div className="p-5 rounded-xl bg-white/5 border border-white/10 space-y-2">
                <div className="flex items-center gap-2 text-accent font-bold text-sm sm:text-base">
                  <Lock className="w-4 h-4" />
                  <span>DTLS-SRTP Encryption</span>
                </div>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  All peer-to-peer media datagrams are cryptographically safeguarded via Datagram Transport Layer Security (DTLS) and Secure Real-time Transport Protocol (SRTP). This mathematical guarantee ensures that no third-party, internet service provider, or rogue actor can intercept, tap, or decipher your live calls.
                </p>
              </div>

              <div className="p-5 rounded-xl bg-white/5 border border-white/10 space-y-2">
                <div className="flex items-center gap-2 text-accent font-bold text-sm sm:text-base">
                  <Server className="w-4 h-4" />
                  <span>Distributed STUN/TURN Relays</span>
                </div>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  Real-world networks frequently involve complex NATs (Network Address Translation) and strict corporate firewalls. Our geographically distributed STUN (Session Traversal Utilities for NAT) and TURN (Traversal Using Relays around NAT) clusters ensure seamless peer traversal without recording media payload.
                </p>
              </div>

              <div className="p-5 rounded-xl bg-white/5 border border-white/10 space-y-2">
                <div className="flex items-center gap-2 text-primary font-bold text-sm sm:text-base">
                  <Zap className="w-4 h-4" />
                  <span>Real-Time WebSocket Signaling</span>
                </div>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  Session initiation, SDP offer/answer handshakes, and ICE candidate negotiation take place across high-speed, lightweight WebSocket tunnels. Matches are coordinated and negotiated in under 150 milliseconds, delivering instant transitions when skipping to new partners.
                </p>
              </div>
            </div>

            <div className="p-5 rounded-xl bg-primary/10 border border-primary/20 space-y-2">
              <div className="flex items-center gap-2 text-primary font-bold text-sm sm:text-base">
                <Eye className="w-4 h-4" />
                <span>AI Content Moderation Pipeline</span>
              </div>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                Our proprietary moderation pipeline integrates edge neural models and distributed computer vision processors that continuously monitor video frames for illicit material, nudity, weapon detection, and abusive behavior. Frame samples are processed ephemerally in RAM and immediately flushed without long-term storage.
              </p>
            </div>
          </section>

          {/* Section 4: Our Commitment to Safety */}
          <section className="bg-card/40 backdrop-blur-xl border border-white/10 rounded-2xl p-6 sm:p-10 space-y-6">
            <div className="flex items-center gap-3.5 text-accent">
              <div className="w-12 h-12 rounded-xl bg-accent/15 border border-accent/40 flex items-center justify-center">
                <Shield className="w-6 h-6 text-accent" />
              </div>
              <div>
                <span className="text-xs font-mono uppercase tracking-widest text-accent/80">Integrity &amp; Protection</span>
                <h2 className="text-2xl sm:text-3xl font-bold text-white">Our Commitment to Safety</h2>
              </div>
            </div>

            <div className="text-sm sm:text-base text-muted-foreground leading-relaxed space-y-4">
              <p>
                Safety is not an optional afterthought at NexusRandom—it is the foundational prerequisite of our service. We recognize that anonymous video chat carries inherent risks, which is why we enforce a holistic, multi-layered safety strategy designed to deter bad actors and empower users.
              </p>
              <p>
                Our defense architecture combines real-time automated AI detection systems that scan video feeds for non-compliant imagery with a dedicated, trained human moderation team operating 24 hours a day, 365 days a year. Every user interface contains an intuitive, one-click reporting mechanism that instantly disconnects abusive partners and prioritizes the incident in our moderation queue.
              </p>
              <p>
                Violators of our community guidelines face swift, uncompromising ban enforcement executed through salted cryptographic IP hashing and browser fingerprinting. Furthermore, we enforce a mandatory age verification gate confirming that every participant is at least 18 years of age. NexusRandom maintains a zero-tolerance policy against child sexual exploitation, non-consensual nudity, cyberbullying, hate speech, and harassment.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
              <div className="flex items-center gap-2.5 text-xs sm:text-sm text-white bg-white/5 border border-white/10 rounded-xl p-3">
                <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                <span>Instant User Reporting Tools</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs sm:text-sm text-white bg-white/5 border border-white/10 rounded-xl p-3">
                <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                <span>Strict 18+ Age Gate</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs sm:text-sm text-white bg-white/5 border border-white/10 rounded-xl p-3">
                <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                <span>Permanent IP Ban Enforcement</span>
              </div>
            </div>

            <div className="pt-2">
              <Link
                href="/safety"
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-primary hover:text-white transition-colors"
              >
                <span>Read our full Safety Center policies</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </section>

          {/* Section 5: Contact Us */}
          <section className="bg-gradient-to-br from-card/60 via-card/40 to-accent/5 backdrop-blur-xl border border-accent/30 rounded-2xl p-6 sm:p-10 space-y-6">
            <div className="flex items-center gap-3.5 text-accent">
              <div className="w-12 h-12 rounded-xl bg-accent/15 border border-accent/40 flex items-center justify-center">
                <Mail className="w-6 h-6 text-accent" />
              </div>
              <div>
                <span className="text-xs font-mono uppercase tracking-widest text-accent/80">Direct Communication</span>
                <h2 className="text-2xl sm:text-3xl font-bold text-white">Contact Us</h2>
              </div>
            </div>

            <div className="text-sm sm:text-base text-muted-foreground leading-relaxed space-y-3">
              <p>
                Have questions, technical feedback, partnership inquiries, or safety reports? Our dedicated platform operations team is here to assist you around the clock.
              </p>
              <div className="p-4 rounded-xl bg-white/5 border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <div className="text-xs font-mono text-muted-foreground">General Support &amp; Technical Inquiries:</div>
                  <a
                    href="mailto:support@nexus-random.online"
                    className="text-base sm:text-lg font-bold text-primary hover:underline font-mono"
                  >
                    support@nexus-random.online
                  </a>
                </div>
                <div className="text-xs text-muted-foreground sm:text-right">
                  Typical response time: <span className="text-white font-semibold">&lt; 24 business hours</span>
                </div>
              </div>
              <p className="text-xs text-muted-foreground">
                For urgent safety or child protection inquiries, please contact our emergency safety desk directly at{" "}
                <a href="mailto:safety@nexus-random.online" className="text-accent hover:underline font-mono font-medium">
                  safety@nexus-random.online
                </a>.
              </p>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}