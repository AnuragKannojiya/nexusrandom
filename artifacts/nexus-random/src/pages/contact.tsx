import { useState } from "react";
import { Link } from "wouter";
import { Mail, ShieldAlert, Wrench, Scale, CheckCircle2, Send, AlertTriangle, Loader2 } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { PageHead } from "@/components/page-head";
import { STATIC_ROUTE_META } from "@/lib/seo";
import { Button } from "@/components/ui/button";

const API_BASE = import.meta.env.VITE_API_BASE_URL ?? import.meta.env.VITE_API_URL ?? "";

export default function Contact() {
  const meta = STATIC_ROUTE_META["/contact"];
  const [topic, setTopic] = useState("General Support");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [ticketId, setTicketId] = useState<number | null>(null);

  const buildMailtoHref = () => {
    const recipient = topic === "Safety / Abuse Report" ? "safety@nexus-random.online" : "support@nexus-random.online";
    const subject = encodeURIComponent(`[NexusRandom] ${topic}`);
    const body = encodeURIComponent(
      `Reply-to: ${email || "Not provided"}\nTopic: ${topic}\n\n${message.trim()}`,
    );
    return `mailto:${recipient}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedMessage = message.trim();
    if (trimmedMessage.length < 5) {
      setErrorMsg("Please enter at least 5 characters so our team can understand your inquiry.");
      return;
    }

    setSubmitting(true);
    setErrorMsg("");
    setTicketId(null);

    try {
      const res = await fetch(`${API_BASE}/api/contacts`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topic,
          email: email.trim() || undefined,
          message: trimmedMessage,
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setErrorMsg(data?.error ?? "Unable to submit your message right now. Please try emailing us directly.");
        return;
      }

      setTicketId(typeof data?.id === "number" ? data.id : 0);
      setMessage("");
      setEmail("");
    } catch {
      setErrorMsg("Could not reach the support server right now. You can send via email below instead.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-[100dvh] flex flex-col relative overflow-hidden bg-background text-foreground">
      <PageHead
        title={meta.title}
        description={meta.description}
        canonicalPath={meta.canonicalPath}
        ogType={meta.ogType}
      />

      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-primary/15 blur-[120px] rounded-full mix-blend-screen" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-accent/15 blur-[120px] rounded-full mix-blend-screen" />
      </div>

      <SiteHeader />

      <main className="flex-1 relative z-10 max-w-5xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-12">
        <section className="space-y-3 text-center sm:text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/30 text-primary text-xs font-mono">
            <Mail className="w-3.5 h-3.5" />
            <span>Support &amp; Trust Desk</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
            Contact{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
              NexusRandom
            </span>
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground max-w-2xl leading-relaxed">
            Reach our engineering, moderation, or privacy team directly. Submissions sent here go straight to our moderation &amp; support inbox.
          </p>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="bg-card/50 border border-white/10 rounded-2xl p-6 space-y-2.5">
            <div className="w-10 h-10 rounded-xl bg-primary/15 border border-primary/30 flex items-center justify-center text-primary">
              <Wrench className="w-5 h-5" />
            </div>
            <h2 className="text-lg font-bold text-white">Technical Support &amp; Appeals</h2>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              For camera/mic issues, connection errors, or false-positive ban appeal reviews.
            </p>
            <a
              href="mailto:support@nexus-random.online"
              className="inline-block text-xs sm:text-sm font-mono text-primary hover:underline pt-1"
            >
              support@nexus-random.online
            </a>
          </div>

          <div className="bg-card/50 border border-white/10 rounded-2xl p-6 space-y-2.5">
            <div className="w-10 h-10 rounded-xl bg-destructive/15 border border-destructive/30 flex items-center justify-center text-destructive">
              <ShieldAlert className="w-5 h-5" />
            </div>
            <h2 className="text-lg font-bold text-white">Trust &amp; Safety Escalations</h2>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              For urgent abuse reports, policy violations, or safety feedback outside live chat.
            </p>
            <a
              href="mailto:safety@nexus-random.online"
              className="inline-block text-xs sm:text-sm font-mono text-primary hover:underline pt-1"
            >
              safety@nexus-random.online
            </a>
          </div>

          <div className="bg-card/50 border border-white/10 rounded-2xl p-6 space-y-2.5">
            <div className="w-10 h-10 rounded-xl bg-accent/15 border border-accent/30 flex items-center justify-center text-accent">
              <Scale className="w-5 h-5" />
            </div>
            <h2 className="text-lg font-bold text-white">Privacy &amp; Legal Inquiries</h2>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              For GDPR/CCPA data questions, copyright notices, or compliance documentation.
            </p>
            <Link
              href="/privacy"
              className="inline-block text-xs sm:text-sm font-medium text-primary hover:underline pt-1"
            >
              Review Privacy Policy →
            </Link>
          </div>
        </section>

        <section className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">
          <div className="lg:col-span-3 bg-card/50 backdrop-blur-xl border border-white/10 rounded-2xl p-6 sm:p-8 space-y-5">
            <h2 className="text-xl font-bold text-white">Send a Message</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <label htmlFor="contact-topic" className="text-xs sm:text-sm font-medium text-white">
                  Inquiry Type
                </label>
                <select
                  id="contact-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full bg-black/40 border border-white/15 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:ring-1 focus:ring-primary"
                >
                  <option value="General Support">General Support</option>
                  <option value="Bug Report">Bug / WebRTC Connection Issue</option>
                  <option value="Ban Appeal">Ban Review Appeal</option>
                  <option value="Safety / Abuse Report">Safety / Abuse Report</option>
                  <option value="Privacy / Legal">Privacy / Legal Question</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="contact-email" className="text-xs sm:text-sm font-medium text-white">
                  Your Email (optional for feedback, required for email replies)
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full bg-black/40 border border-white/15 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="contact-message" className="text-xs sm:text-sm font-medium text-white">
                  Details
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  minLength={5}
                  maxLength={4000}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Include your browser, device type, approximate time, and details of your question or issue..."
                  className="w-full bg-black/40 border border-white/15 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <Button
                  type="submit"
                  disabled={submitting}
                  className="h-11 px-6 bg-primary hover:bg-primary/90 text-black font-bold rounded-xl cursor-pointer disabled:opacity-60"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4 mr-2" />
                      Send Message
                    </>
                  )}
                </Button>

                <a
                  href={buildMailtoHref()}
                  className="text-xs text-muted-foreground hover:text-primary underline underline-offset-4"
                >
                  Or email directly
                </a>
              </div>

              {errorMsg && (
                <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-destructive/10 border border-destructive/30 text-xs sm:text-sm text-destructive">
                  <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <p>{errorMsg}</p>
                    <a href={buildMailtoHref()} className="underline text-white">
                      Open email draft instead →
                    </a>
                  </div>
                </div>
              )}

              {ticketId !== null && (
                <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-primary/10 border border-primary/30 text-xs sm:text-sm text-white">
                  <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  <span>
                    Message received{ticketId > 0 ? ` (Reference #${ticketId})` : ""}. Our support &amp; moderation team will review it shortly.
                  </span>
                </div>
              )}
            </form>
          </div>

          <div className="lg:col-span-2 bg-card/40 border border-white/10 rounded-2xl p-6 space-y-4">
            <h2 className="text-lg font-bold text-white">Before You Message</h2>
            <ul className="space-y-3 text-xs sm:text-sm text-muted-foreground leading-relaxed">
              <li>
                <strong className="text-white">Camera or mic blocked?</strong> Check our{" "}
                <Link
                  href="/guides/fix-camera-mic-browser-permissions"
                  className="text-primary hover:underline"
                >
                  browser permissions troubleshooting guide
                </Link>
                .
              </li>
              <li>
                <strong className="text-white">Need quick answers?</strong> Browse the{" "}
                <Link href="/faq" className="text-primary hover:underline">
                  Frequently Asked Questions
                </Link>
                .
              </li>
              <li>
                <strong className="text-white">Appealing a ban?</strong> Include the approximate date/time and your browser/network details so our team can investigate.
              </li>
            </ul>
          </div>
        </section>
      </main>
    </div>
  );
}
