import { useState, useMemo } from "react";
import { Link } from "wouter";
import {
  HelpCircle, ChevronDown, Search,
  Shield, Sparkles, MessageSquare, Zap, Lock, Mail,
  CheckCircle2, ExternalLink
} from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { PageHead } from "@/components/page-head";
import { STATIC_ROUTE_META } from "@/lib/seo";

interface FAQItem {
  id: string;
  category: "general" | "safety" | "tech" | "moderation";
  question: string;
  answer: string | React.ReactNode;
}

const FAQ_ITEMS: FAQItem[] = [
  {
    id: "what-is-nexusrandom",
    category: "general",
    question: "1. What is NexusRandom?",
    answer:
      "NexusRandom is a modern, privacy-first random video and text chat web platform designed to facilitate spontaneous, genuine one-on-one connections between individuals across the globe. Unlike older chat sites that suffer from outdated architecture and safety vulnerabilities, NexusRandom combines next-generation WebRTC peer-to-peer technology with autonomous artificial intelligence moderation. Users can instantly meet strangers, practice foreign languages, share creative ideas, and explore diverse cultural perspectives from any web browser without installing additional software."
  },
  {
    id: "is-free",
    category: "general",
    question: "2. Is NexusRandom free to use?",
    answer:
      "Yes, NexusRandom is 100% free to use for all adult participants worldwide. There are absolutely no hidden subscription fees, paywalls, coin systems, credit card requirements, or premium membership tiers required to access any video or text chat features. We sustain platform operating and bandwidth costs exclusively through unobtrusive, policy-compliant digital advertisements that respect your browsing flow and never compromise your privacy."
  },
  {
    id: "account-requirement",
    category: "general",
    question: "3. Do I need to create an account?",
    answer:
      "No, you do not need to register, create an account, or log in to use NexusRandom. We believe anonymity is essential for authentic, pressure-free social discovery. We never request your name, email address, phone number, social media handles, or passwords. You can launch your video chat session within seconds simply by confirming our age requirement and granting your browser camera and microphone permissions."
  },
  {
    id: "matching-system",
    category: "tech",
    question: "4. How does the matching system work?",
    answer:
      "NexusRandom utilizes a high-speed WebSocket signaling cluster that pairs active users based on mutual availability and optional interest tags. When you click \"Start Chat\", our matchmaking algorithm immediately searches our active connection pool. If you have specified interest tags (e.g. \"gaming\", \"anime\", or \"music\"), it prioritizes pairing you with another user searching for matching keywords. Once a match is made, the signaling server negotiates an instant direct peer-to-peer WebRTC connection between both devices."
  },
  {
    id: "video-encryption",
    category: "safety",
    question: "5. Is my video call encrypted?",
    answer:
      "Yes, all video and voice calls on NexusRandom are encrypted end-to-end using industry-standard DTLS (Datagram Transport Layer Security) and SRTP (Secure Real-time Transport Protocol). Because WebRTC creates a direct, peer-to-peer media tunnel between your browser and your partner's browser, your video and audio feeds never pass through or touch our centralized media servers. Consequently, your calls are never intercepted, recorded, saved, or archived by NexusRandom under any circumstances."
  },
  {
    id: "inappropriate-behavior",
    category: "moderation",
    question: "6. What should I do if someone is inappropriate?",
    answer:
      "If your chat partner displays inappropriate content, behaves aggressively, or violates our community guidelines, click the red \"Report\" button located on the video interface immediately. You will be prompted to select the violation type (e.g., Nudity, Harassment, Minor Safety, Spam), after which the call is severed in a fraction of a second so you never have to see or hear the user again. Your report immediately flags the offender's session in our automated filtering and human moderation queue for rapid permanent ban enforcement."
  },
  {
    id: "content-moderation",
    category: "moderation",
    question: "7. How does content moderation work?",
    answer:
      "NexusRandom employs a rigorous multi-layered moderation architecture running 24 hours a day, 7 days a week. Real-time computer vision and machine learning neural models analyze video frames in volatile RAM to detect nudity, explicit anatomical exposure, weapons, and hate symbols within milliseconds before they reach the remote peer. In parallel, our dedicated team of human trust and safety specialists continuously reviews flagged sessions and user-submitted reports to execute immediate, permanent network bans against bad actors."
  },
  {
    id: "mobile-support",
    category: "tech",
    question: "8. Can I use NexusRandom on mobile?",
    answer:
      "Yes, NexusRandom is fully optimized and responsive for mobile web browsers across iOS and Android devices, including smartphones and tablets. You do not need to download or install an application from the App Store or Google Play. Simply open your preferred mobile browser (such as Safari, Chrome, Firefox, or Samsung Internet), navigate to nexus-random.online, grant camera/microphone permissions when prompted, and start chatting on the go."
  },
  {
    id: "interest-tags",
    category: "general",
    question: "9. What are interest tags?",
    answer:
      "Interest tags are optional keyword filters that allow you to match with strangers who share your specific passions and hobbies. By typing in keywords such as \"music\", \"coding\", \"travel\", \"movies\", \"fitness\", or \"languages\" prior to initiating search, our matching algorithm gives top priority to other users who entered the identical or related tags. This significantly elevates conversation quality by pairing you with people who share your conversational interests rather than relying on total randomness."
  },
  {
    id: "why-banned",
    category: "moderation",
    question: "10. Why was I banned?",
    answer:
      "Bans are issued when a user violates our Community Guidelines or Terms of Service, such as broadcasting nudity, engaging in hate speech, displaying harassment, sharing unauthorized commercial spam, or behaving inappropriately on camera. Bans are enforced automatically across cryptographic IP hashes and hardware signatures. If you believe your ban was triggered accidentally by an automated false positive, you may submit a formal review appeal by emailing support@nexus-random.online with your session details."
  },
  {
    id: "is-safe",
    category: "safety",
    question: "11. Is NexusRandom safe?",
    answer:
      "NexusRandom is engineered from the foundation up with safety as our highest priority. We enforce continuous AI visual scanning, 24/7 human moderation, end-to-end peer encryption, one-click abuse reporting, zero server video storage, and a mandatory 18+ age verification gate. However, because you are speaking with strangers, we urge all participants to practice smart digital safety: never share personal identifying details, do not display private documents on camera, and skip immediately if you ever feel uncomfortable."
  },
  {
    id: "privacy-protection",
    category: "safety",
    question: "12. How is my privacy protected?",
    answer:
      "We practice strict data minimization and privacy by design. NexusRandom does not maintain user profiles, does not require email or phone numbers, and never sells your data to third-party data brokers. Incoming IP addresses are cryptographically hashed using salted SHA-256 algorithms in temporary server memory solely to prevent platform abuse and enforce bans. Because your audio and video streams travel directly between peers without server recording, your private conversations remain strictly between you and your partner."
  },
  {
    id: "supported-browsers",
    category: "tech",
    question: "13. What browsers are supported?",
    answer:
      "NexusRandom supports all modern web browsers that provide standard WebRTC and HTML5 media support. This includes Google Chrome, Apple Safari, Mozilla Firefox, Microsoft Edge, Opera, and Brave on Windows, macOS, Linux, Android, and iOS. For the smoothest video frame rates, lowest audio latency, and best camera switching capabilities, we strongly recommend keeping your browser updated to the latest stable release."
  },
  {
    id: "report-a-bug",
    category: "tech",
    question: "14. How do I report a bug or technical issue?",
    answer:
      "If you experience any software bugs, camera access problems, microphone echoes, or unexpected connection disconnects, we invite your feedback. You can reach our technical engineering team directly by sending an email to support@nexus-random.online. To help us reproduce and resolve the problem rapidly, please describe the issue in detail and specify your operating system, device model, and browser version."
  }
];

export default function FAQ() {
  const meta = STATIC_ROUTE_META["/faq"];
  const [openIds, setOpenIds] = useState<string[]>(["what-is-nexusrandom", "is-free", "video-encryption"]);
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const toggleAccordion = (id: string) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const expandAll = () => {
    setOpenIds(FAQ_ITEMS.map((item) => item.id));
  };

  const collapseAll = () => {
    setOpenIds([]);
  };

  const filteredItems = useMemo(() => {
    return FAQ_ITEMS.filter((item) => {
      const matchesCategory =
        selectedCategory === "all" || item.category === selectedCategory;
      const matchesSearch =
        searchQuery.trim() === "" ||
        item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (typeof item.answer === "string" &&
          item.answer.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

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
        <div className="space-y-4 mb-8 sm:mb-10 text-center sm:text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/30 text-primary text-xs font-mono">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Knowledge Base &amp; Help Center</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
            Frequently Asked <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Questions</span>
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground max-w-2xl leading-relaxed">
            Everything you need to know about NexusRandom: from peer-to-peer WebRTC video encryption and safety policies to matchmaking tags, mobile compatibility, and bug reporting.
          </p>
        </div>

        {/* Search and Category Filter Controls */}
        <div className="space-y-4 mb-8">
          {/* Search Box */}
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search answers, keywords, policies..."
              className="w-full bg-card/60 backdrop-blur-xl border border-white/10 rounded-xl pl-11 pr-4 py-3 text-sm text-white placeholder:text-muted-foreground focus:outline-none focus:border-primary/60 focus:ring-1 focus:ring-primary/60 transition-all"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-muted-foreground hover:text-white"
              >
                Clear
              </button>
            )}
          </div>

          {/* Filter Buttons & Expand/Collapse Toggle */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setSelectedCategory("all")}
                className={`text-xs px-3 py-1.5 rounded-lg border transition-all ${
                  selectedCategory === "all"
                    ? "bg-primary text-black font-semibold border-primary shadow-[0_0_10px_rgba(0,255,255,0.4)]"
                    : "bg-white/5 border-white/10 text-muted-foreground hover:text-white hover:bg-white/10"
                }`}
              >
                All Questions ({FAQ_ITEMS.length})
              </button>
              <button
                type="button"
                onClick={() => setSelectedCategory("general")}
                className={`text-xs px-3 py-1.5 rounded-lg border transition-all ${
                  selectedCategory === "general"
                    ? "bg-primary text-black font-semibold border-primary shadow-[0_0_10px_rgba(0,255,255,0.4)]"
                    : "bg-white/5 border-white/10 text-muted-foreground hover:text-white hover:bg-white/10"
                }`}
              >
                General
              </button>
              <button
                type="button"
                onClick={() => setSelectedCategory("safety")}
                className={`text-xs px-3 py-1.5 rounded-lg border transition-all ${
                  selectedCategory === "safety"
                    ? "bg-primary text-black font-semibold border-primary shadow-[0_0_10px_rgba(0,255,255,0.4)]"
                    : "bg-white/5 border-white/10 text-muted-foreground hover:text-white hover:bg-white/10"
                }`}
              >
                Safety &amp; Privacy
              </button>
              <button
                type="button"
                onClick={() => setSelectedCategory("tech")}
                className={`text-xs px-3 py-1.5 rounded-lg border transition-all ${
                  selectedCategory === "tech"
                    ? "bg-primary text-black font-semibold border-primary shadow-[0_0_10px_rgba(0,255,255,0.4)]"
                    : "bg-white/5 border-white/10 text-muted-foreground hover:text-white hover:bg-white/10"
                }`}
              >
                Technology
              </button>
              <button
                type="button"
                onClick={() => setSelectedCategory("moderation")}
                className={`text-xs px-3 py-1.5 rounded-lg border transition-all ${
                  selectedCategory === "moderation"
                    ? "bg-primary text-black font-semibold border-primary shadow-[0_0_10px_rgba(0,255,255,0.4)]"
                    : "bg-white/5 border-white/10 text-muted-foreground hover:text-white hover:bg-white/10"
                }`}
              >
                Moderation &amp; Rules
              </button>
            </div>

            <div className="flex items-center gap-2 text-xs font-mono text-muted-foreground self-end sm:self-auto">
              <button
                type="button"
                onClick={expandAll}
                className="hover:text-primary transition-colors underline"
              >
                Expand all
              </button>
              <span>•</span>
              <button
                type="button"
                onClick={collapseAll}
                className="hover:text-primary transition-colors underline"
              >
                Collapse all
              </button>
            </div>
          </div>
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-3.5 mb-12">
          {filteredItems.length === 0 ? (
            <div className="bg-card/40 backdrop-blur-xl border border-white/10 rounded-2xl p-8 text-center space-y-2">
              <HelpCircle className="w-8 h-8 text-muted-foreground mx-auto" />
              <div className="text-white font-medium">No matching questions found</div>
              <p className="text-xs text-muted-foreground">
                Try searching for different keywords or reset your filter.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setSelectedCategory("all");
                }}
                className="text-xs font-mono text-primary hover:underline pt-2"
              >
                Reset filters
              </button>
            </div>
          ) : (
            filteredItems.map((item) => {
              const isOpen = openIds.includes(item.id);
              return (
                <section
                  key={item.id}
                  id={item.id}
                  className="bg-card/40 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden transition-all duration-200 hover:border-primary/30"
                >
                  <button
                    type="button"
                    onClick={() => toggleAccordion(item.id)}
                    className="w-full text-left p-5 sm:p-6 flex items-center justify-between gap-4 select-none focus:outline-none"
                    aria-expanded={isOpen}
                  >
                    <div className="flex items-center gap-3">
                      <span className="w-2 h-2 rounded-full bg-primary shrink-0 shadow-[0_0_8px_rgba(0,255,255,0.8)]" />
                      <h2 className="text-base sm:text-lg font-bold text-white leading-snug">
                        {item.question}
                      </h2>
                    </div>
                    <div
                      className={`w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center shrink-0 text-muted-foreground transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-primary border-primary/40 bg-primary/10" : ""
                      }`}
                    >
                      <ChevronDown className="w-4 h-4" />
                    </div>
                  </button>

                  {isOpen && (
                    <div className="px-5 sm:px-6 pb-6 pt-1 text-sm sm:text-base text-muted-foreground leading-relaxed border-t border-white/5 space-y-3">
                      <p>{item.answer}</p>
                      {item.id === "is-safe" && (
                        <div className="pt-2">
                          <Link
                            href="/safety"
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline"
                          >
                            <span>Visit our full Safety Center</span>
                            <ExternalLink className="w-3 h-3" />
                          </Link>
                        </div>
                      )}
                      {item.id === "privacy-protection" && (
                        <div className="pt-2">
                          <Link
                            href="/privacy"
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline"
                          >
                            <span>Read our detailed Privacy Policy</span>
                            <ExternalLink className="w-3 h-3" />
                          </Link>
                        </div>
                      )}
                    </div>
                  )}
                </section>
              );
            })
          )}
        </div>

        {/* Still Have Questions? Card */}
        <section className="bg-gradient-to-br from-card/60 via-card/40 to-primary/10 backdrop-blur-xl border border-primary/30 rounded-2xl p-6 sm:p-8 space-y-4 shadow-[0_0_25px_rgba(0,255,255,0.06)]">
          <div className="flex items-center gap-3 text-primary">
            <div className="w-10 h-10 rounded-xl bg-primary/15 border border-primary/40 flex items-center justify-center">
              <Mail className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-bold text-white">Still Have Questions?</h2>
              <p className="text-xs text-muted-foreground">Our support and moderation engineers are available 24/7</p>
            </div>
          </div>

          <p className="text-sm text-muted-foreground leading-relaxed">
            Can&apos;t find what you&apos;re looking for in our FAQ? Feel free to contact our dedicated support specialists directly. Whether you have questions regarding device camera compatibility, advertising standards, or ban appeals, we are here to assist you.
          </p>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 pt-2">
            <a
              href="mailto:support@nexus-random.online"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-primary text-black font-semibold text-sm hover:shadow-[0_0_20px_rgba(0,255,255,0.5)] transition-all font-mono"
            >
              <Mail className="w-4 h-4" />
              <span>support@nexus-random.online</span>
            </a>
            <div className="flex items-center gap-3 text-xs text-muted-foreground">
              <Link href="/safety" className="hover:text-white transition-colors underline">
                Safety Center
              </Link>
              <span>•</span>
              <Link href="/guidelines" className="hover:text-white transition-colors underline">
                Community Guidelines
              </Link>
              <span>•</span>
              <Link href="/terms" className="hover:text-white transition-colors underline">
                Terms of Service
              </Link>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}