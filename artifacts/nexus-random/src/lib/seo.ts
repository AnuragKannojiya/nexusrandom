export const SITE_URL = "https://nexus-random.online";
export const SITE_NAME = "NexusRandom";

export interface RouteMeta {
  title: string;
  description: string;
  canonicalPath: string;
  ogType?: "website" | "article";
  noIndex?: boolean;
}

export const STATIC_ROUTE_META: Record<string, RouteMeta> = {
  "/": {
    title: "NexusRandom – Random Video & Text Chat with Strangers",
    description:
      "Chat with random strangers instantly via encrypted WebRTC video and live text. No sign-up needed. Interest matching, safety moderation, and practical communication guides.",
    canonicalPath: "/",
    ogType: "website",
  },
  "/guides": {
    title: "Video Chat Guides & Safety Resources – NexusRandom",
    description:
      "Read practical guides on online video chat safety, WebRTC peer-to-peer privacy, practicing foreign languages, fixing browser camera/mic permissions, and chat etiquette.",
    canonicalPath: "/guides",
    ogType: "website",
  },
  "/about": {
    title: "About NexusRandom – Privacy-First Video Chat Platform",
    description:
      "Learn about NexusRandom's mission, WebRTC peer-to-peer architecture, AI and human safety oversight, and commitment to accessible, account-free global conversations.",
    canonicalPath: "/about",
    ogType: "website",
  },
  "/safety": {
    title: "Safety Centre & Moderation Policies – NexusRandom",
    description:
      "Explore NexusRandom's multi-layered safety architecture, real-time moderation tools, privacy tips for video chatting, and how to report abusive behavior.",
    canonicalPath: "/safety",
    ogType: "website",
  },
  "/faq": {
    title: "Frequently Asked Questions (FAQ) – NexusRandom",
    description:
      "Answers to common questions about NexusRandom: WebRTC encryption, interest tags, mobile browser compatibility, moderation rules, and troubleshooting.",
    canonicalPath: "/faq",
    ogType: "website",
  },
  "/contact": {
    title: "Contact & Support – NexusRandom",
    description:
      "Get in touch with the NexusRandom team for technical bug reports, safety escalations, privacy inquiries, or ban review appeals.",
    canonicalPath: "/contact",
    ogType: "website",
  },
  "/terms": {
    title: "Terms of Service – NexusRandom",
    description:
      "Read the NexusRandom Terms of Service covering eligibility, acceptable use, intellectual property, and platform moderation enforcement.",
    canonicalPath: "/terms",
    ogType: "website",
  },
  "/privacy": {
    title: "Privacy Policy – NexusRandom",
    description:
      "Understand how NexusRandom minimizes data collection, hashes IP addresses for abuse prevention, uses cookies, and routes WebRTC media peer-to-peer.",
    canonicalPath: "/privacy",
    ogType: "website",
  },
  "/guidelines": {
    title: "Community Guidelines – NexusRandom",
    description:
      "Review NexusRandom's community standards, zero-tolerance rules against harassment and explicit content, and how users keep conversations respectful.",
    canonicalPath: "/guidelines",
    ogType: "website",
  },
};
