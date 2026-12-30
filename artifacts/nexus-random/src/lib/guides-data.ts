export interface GuideSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface GuideArticle {
  slug: string;
  title: string;
  description: string;
  category: "Safety" | "Privacy & Tech" | "Communication" | "Troubleshooting";
  readingTime: string;
  publishedAt: string;
  updatedAt: string;
  author: string;
  keyTakeaways: string[];
  sections: GuideSection[];
}

export const GUIDE_ARTICLES: GuideArticle[] = [
  {
    slug: "online-video-chat-safety-guide",
    title: "The Complete Guide to Staying Safe on Random Video Chat",
    description:
      "Practical digital hygiene, privacy safeguards, and scam-prevention habits every adult should follow before joining a live video call with someone new.",
    category: "Safety",
    readingTime: "6 min read",
    publishedAt: "2026-11-18",
    updatedAt: "2026-12-08",
    author: "NexusRandom Trust & Safety Team",
    keyTakeaways: [
      "Audit your physical background before turning on your camera so mail, badges, windows, or street signs are not visible.",
      "Keep all conversations on the platform—never move quickly to private messaging apps where you expose phone numbers or personal handles.",
      "Recognize common social engineering patterns, including fake tech support, unsolicited links, and recording blackmail attempts.",
      "Use the Report and Next buttons immediately at the first sign of boundary-crossing behavior.",
    ],
    sections: [
      {
        heading: "1. Prepare Your Environment Before Connecting",
        paragraphs: [
          "Most privacy leaks during live video calls happen accidentally through what sits behind you rather than what you say. A framed work badge, a shipping label on an open parcel, a school pennant, or a recognizable street outside your window can reveal your city, workplace, or daily routine within seconds.",
          "Before starting a session, open your local camera preview and inspect the entire frame. Angle your laptop or phone against a neutral wall, bookcase without personal mail, or tidy desk. If you live in an area with distinctive landmarks outside your window, close the blinds or angle your camera away from the glass.",
        ],
        bullets: [
          "Remove prescription bottles, letters, credit cards, and IDs from desk range.",
          "Mute system notifications or hide desktop icons if you ever adjust device settings near your screen.",
          "Check lighting so your face is clear without illuminating confidential items in the background.",
        ],
      },
      {
        heading: "2. Protect Your Digital Identity and Metadata",
        paragraphs: [
          "Anonymity works best when you treat every new conversation with healthy boundaries. Even if a stranger seems friendly during the first five minutes, avoid sharing your full legal name, employer, university name, Instagram or Telegram handle, or email address.",
          "Bad actors frequently build rapport quickly and then ask to switch to another platform such as WhatsApp, Snapchat, or Discord. Moving off-platform removes the automated safety protections and one-click reporting tools built into NexusRandom, and often exposes your phone number or cross-platform profile photos.",
        ],
        bullets: [
          "Use first names or nicknames only when chatting casually.",
          "Never click shortened URLs, QR codes held up to a webcam, or file-download links sent in text chat.",
          "Keep your browser updated so WebRTC and media permissions stay sandboxed properly.",
        ],
      },
      {
        heading: "3. Spot Common Scams and Coercion Tactics",
        paragraphs: [
          "Across the open web, scammers rely on predictable scripts. One common tactic is impersonating a moderator or claiming your account will be banned unless you verify yourself on an external link. Legitimate NexusRandom moderators never message you inside a random chat requesting passwords, verification codes, or money.",
          "Another pattern involves screen-recording pressure or financial extortion. Remember that anything broadcast over any live video stream anywhere on the internet could theoretically be captured by a third-party screen recorder on the other person's device. Never share sensitive personal moments, financial details, or compromising visuals on camera—and if anyone ever threatens you, end the call immediately, report the session, and never pay extortion demands.",
        ],
      },
      {
        heading: "4. Use Built-In Safety Controls Confidently",
        paragraphs: [
          "You never owe a stranger your time or politeness if they make you uncomfortable. The Next and Stop controls exist so you can leave a conversation in under a second without explanation.",
          "If someone violates community rules—such as displaying explicit content, hate symbols, harassment, or spam—click Report before skipping. Reporting helps automated systems and human reviewers identify repeat offenders and remove them from the network permanently.",
        ],
      },
    ],
  },
  {
    slug: "how-webrtc-encryption-works",
    title: "How WebRTC Peer-to-Peer Encryption Works (And What It Protects)",
    description:
      "A clear, non-jargon walkthrough of DTLS, SRTP, ICE, STUN, and TURN—and why direct browser-to-browser streaming removes central video storage.",
    category: "Privacy & Tech",
    readingTime: "7 min read",
    publishedAt: "2026-11-22",
    updatedAt: "2026-12-09",
    author: "NexusRandom Engineering",
    keyTakeaways: [
      "WebRTC encrypts all media streams in transit by default using DTLS for key exchange and SRTP for audio/video packets.",
      "Signaling servers only help two browsers find each other; once matched, media flows peer-to-peer.",
      "STUN discovers your public network path, while TURN acts as an encrypted fallback relay when strict firewalls block direct connections.",
      "Understanding ICE candidates helps explain why privacy-conscious users sometimes pair WebRTC with a trusted VPN or browser IP protection.",
    ],
    sections: [
      {
        heading: "1. Signaling vs. Media: Two Separate Channels",
        paragraphs: [
          "When you click Start Chat on a modern WebRTC platform, your browser does not immediately stream video to a central server. Instead, it connects over WebSocket to a lightweight signaling service whose only job is matchmaking and exchanging connection metadata (Session Description Protocol, or SDP offers and answers).",
          "Once both browsers agree on supported audio/video codecs and exchange network reachability candidates, the signaling server steps out of the media path. Your webcam and microphone feed travel over a direct peer-to-peer connection—meaning NexusRandom never buffers, stores, or archives your video calls on disk.",
        ],
      },
      {
        heading: "2. DTLS and SRTP: Mandatory End-to-End Transport Encryption",
        paragraphs: [
          "Unlike legacy Flash-era video chats that could transmit unencrypted streams, the W3C and IETF WebRTC specification forbids unencrypted media. Every compliant browser enforces two cryptographic layers simultaneously.",
          "First, DTLS (Datagram Transport Layer Security) performs a handshake directly between the two browsers, verifying cryptographic fingerprints exchanged during signaling and negotiating shared session keys. Second, SRTP (Secure Real-time Transport Protocol) encrypts and authenticates every single audio and video frame before it leaves your network interface.",
        ],
        bullets: [
          "Even if someone monitors your local Wi-Fi or ISP traffic, media packets remain encrypted with ephemeral session keys.",
          "Text chat messages sent over WebRTC DataChannels are similarly protected by DTLS.",
          "Session keys exist only in volatile browser memory and vanish the moment you click Next or close the tab.",
        ],
      },
      {
        heading: "3. How STUN and TURN Connect Browsers Behind Firewalls",
        paragraphs: [
          "Most home routers and mobile networks sit behind Network Address Translation (NAT), which hides devices behind a shared public address. WebRTC uses ICE (Interactive Connectivity Establishment) to test the fastest reliable route between two peers.",
          "A STUN server simply echoes back your public IP and port so your browser knows how it looks from the outside internet. In roughly 80–85% of sessions, peers connect directly after STUN discovery. For strict corporate or symmetric mobile NATs that block direct incoming UDP packets, a TURN server relays the already-encrypted SRTP packets without decrypting their contents.",
        ],
      },
      {
        heading: "4. Practical Privacy Considerations for Users",
        paragraphs: [
          "Because direct peer-to-peer ICE negotiation exchanges network candidates between browsers, advanced network tools on a peer's machine can inspect the public IP address used for the P2P socket—unless a TURN relay or VPN masks it. That is a fundamental property of how peer-to-peer WebRTC works across all browsers.",
          "If you want extra network-level privacy while chatting, use a reputable VPN with WebRTC leak protection enabled, or enable your browser's privacy setting that restricts local mDNS/host ICE candidates. That keeps your home IP private while preserving crisp encrypted video.",
        ],
      },
    ],
  },
  {
    slug: "practice-languages-through-video-chat",
    title: "How to Practice a Foreign Language with Native Speakers Online",
    description:
      "Turn spontaneous 5-minute video conversations into effective speaking practice using interest tags, structured prompts, and active listening habits.",
    category: "Communication",
    readingTime: "6 min read",
    publishedAt: "2026-11-26",
    updatedAt: "2026-12-08",
    author: "NexusRandom Editorial",
    keyTakeaways: [
      "Use targeted interest tags like 'spanish', 'japanese', 'english', or 'languageexchange' to reach learners with similar goals.",
      "Prepare three low-pressure open questions in advance so you never freeze in the first ten seconds.",
      "Ask for gentle corrections on one specific goal per session rather than expecting a formal lesson.",
      "Short, frequent 15-minute speaking sessions build fluency faster than rare marathon calls.",
    ],
    sections: [
      {
        heading: "1. Why Spontaneous Conversation Accelerates Fluency",
        paragraphs: [
          "Flashcard apps and grammar workbooks build passive recognition, but real-world speaking requires instant retrieval under mild time pressure. Talking face-to-face with a stranger forces your brain to interpret natural cadence, regional accents, facial cues, and everyday idioms that textbooks rarely cover.",
          "Because there is no grading rubric or long-term social pressure in a casual video chat, learners often report lower performance anxiety after just three or four short conversations.",
        ],
      },
      {
        heading: "2. Set Smart Interest Tags Before Searching",
        paragraphs: [
          "Random matching without tags connects you with anyone online, which is great for variety but hit-or-miss for language study. Entering focused tags such as language, english, spanish, french, korean, or coding narrows the pool toward people who actively want topic-based conversation.",
          "Combine one language tag with one hobby tag—for example, 'japanese' and 'anime', or 'spanish' and 'travel'. Shared hobbies immediately give both speakers concrete vocabulary to talk about.",
        ],
      },
      {
        heading: "3. Use the 30-Second Opener Framework",
        paragraphs: [
          "The biggest barrier for language learners is the opening moment when the camera connects. Prepare a polite, clear introduction in your target language so your first sentence is automatic: mention your name or city, state clearly that you are practicing their language, and ask an easy open-ended question.",
        ],
        bullets: [
          "\"Hi! I'm practicing my Spanish today—would you mind chatting for a few minutes about food or music?\"",
          "\"Hello! I'm learning English from Brazil. What's a typical weekend like in your city?\"",
          "\"Hey! Are you into movies or gaming? I'm trying to practice natural everyday phrases.\"",
        ],
      },
      {
        heading: "4. Offer Value Back (Language Exchange Mindset)",
        paragraphs: [
          "The most memorable conversations feel like an equal exchange rather than one person acting as an unpaid tutor. Offer to spend half the call in your partner's target language or teach them phrases from yours, share genuine curiosity about their local culture, and thank them warmly when they explain an idiom.",
          "Keep a small notepad beside your keyboard to jot down two or three new phrases after each call. Reviewing six real conversational expressions per day quickly compounds into practical fluency.",
        ],
      },
    ],
  },
  {
    slug: "fix-camera-mic-browser-permissions",
    title: "Troubleshooting Camera & Microphone Issues in Chrome, Safari, and Mobile Browsers",
    description:
      "Step-by-step diagnostics when your webcam shows black, audio echoes, or your browser blocks media permissions during a video chat.",
    category: "Troubleshooting",
    readingTime: "6 min read",
    publishedAt: "2026-11-30",
    updatedAt: "2026-12-10",
    author: "NexusRandom Engineering",
    keyTakeaways: [
      "Browser permissions fail most often because OS-level privacy settings on macOS or Windows block the browser itself.",
      "Only one application can hold exclusive camera access on many Windows and Android devices—close Zoom, Discord, or OBS first.",
      "Always verify the site is loaded over HTTPS; browsers block getUserMedia() on insecure HTTP connections.",
      "Use wired earbuds or headphones to eliminate acoustic echo when built-in speakers sit near your microphone.",
    ],
    sections: [
      {
        heading: "1. Check Browser Site Permissions First",
        paragraphs: [
          "If you accidentally clicked 'Block' when first prompted for camera or microphone access, the browser remembers that choice and refuses future video requests silently.",
          "In Chrome, Edge, or Brave on desktop, click the tune/lock icon to the left of the address bar, set both Camera and Microphone to 'Allow', and reload the page. In Safari on macOS or iOS, open Safari Settings > Websites > Camera and Microphone and switch the permission for nexus-random.online to 'Allow'.",
        ],
      },
      {
        heading: "2. Verify Operating System Privacy Locks",
        paragraphs: [
          "Even if your browser says 'Allow', your operating system can override it. On macOS, open System Settings > Privacy & Security > Camera (and Microphone) and confirm your browser toggle is enabled. Note that toggling it on macOS requires restarting the browser for the change to take effect.",
          "On Windows 10 and 11, open Settings > Privacy & security > Camera and confirm 'Let desktop apps access your camera' is switched on. On iOS, ensure Screen Time content restrictions have not disabled camera access for Safari.",
        ],
      },
      {
        heading: "3. Release Hardware Locks from Background Apps",
        paragraphs: [
          "On Windows laptops and many Android phones, camera drivers only allow one active process to read frames at a time. If Zoom, Microsoft Teams, OBS Studio, Discord, or another browser tab is already previewing your webcam, WebRTC may fail to acquire video and fall back to audio-only or a blank preview.",
          "Close unused video conferencing apps completely from the system tray, unplug and reconnect external USB webcams if needed, and refresh the chat tab.",
        ],
      },
      {
        heading: "4. Fix Black Preview, Audio Echo, and Mobile Orientation",
        paragraphs: [
          "If your partner hears an echo of their own voice, your microphone is picking up sound from your laptop or phone speakers. Switching to headphones or earbuds resolves echo instantly and dramatically improves speech clarity.",
          "On iOS Safari and Android Chrome, avoid switching apps while a WebRTC call is active, as mobile operating systems suspend background camera streams to save battery. Keep your browser in the foreground, ensure Low Power Mode is not throttling video encoding, and test your mic level once before joining a queue.",
        ],
      },
    ],
  },
  {
    slug: "video-chat-etiquette-conversation-starters",
    title: "Online Video Chat Etiquette: Lighting, Framing, and Great Conversation Starters",
    description:
      "Make a strong first impression on random video chat with simple framing adjustments, respectful communication habits, and engaging icebreakers.",
    category: "Communication",
    readingTime: "5 min read",
    publishedAt: "2026-12-03",
    updatedAt: "2026-12-09",
    author: "NexusRandom Editorial",
    keyTakeaways: [
      "Eye-level camera placement and soft front lighting immediately make conversations feel warmer and more natural.",
      "Avoid staring silently or pointing cameras at ceilings—a quick wave or smile within two seconds cuts skip rates dramatically.",
      "Respect time-zone differences and cultural norms when chatting with people across 190+ countries.",
      "End conversations politely rather than abrupt insults; a simple 'nice talking, take care' keeps the community welcoming.",
    ],
    sections: [
      {
        heading: "1. Camera Framing and Lighting Basics",
        paragraphs: [
          "On random video chat, people decide whether to stay or skip within the first two to three seconds. Most quick skips happen not because of who you are, but because the camera points at a dark ceiling, half a forehead, or a backlit silhouette where the viewer cannot see your expression.",
          "Elevate your laptop on a couple of books so the lens sits roughly at eye level, sit facing a soft lamp or window rather than having a bright window behind you, and center your head and shoulders in the frame.",
        ],
      },
      {
        heading: "2. The First Five Seconds Matter",
        paragraphs: [
          "Because WebRTC streams connect in fractions of a second, both participants sometimes catch each other mid-yawn or staring blankly at the screen. Smiling, giving a brief wave, and saying a friendly 'Hey, how's your day going?' immediately signals that you are an approachable human ready for a real chat.",
          "If you prefer starting via text while getting comfortable, type a quick greeting in the chat panel alongside the video feed.",
        ],
      },
      {
        heading: "3. Icebreakers That Actually Spark Conversation",
        paragraphs: [
          "Generic 'hey' / 'where are you from' loops often fizzle out after twenty seconds. Asking specific, low-stakes questions invites stories instead of one-word answers:",
        ],
        bullets: [
          "\"What's one song or movie you've been obsessed with this week?\"",
          "\"If I visited your city for 24 hours, what local food would I have to try?\"",
          "\"Are you a morning person or a late-night owl—what time is it where you are?\"",
          "\"What's a hobby you got into recently that surprised you?\"",
        ],
      },
      {
        heading: "4. Practicing Patience Across Cultures",
        paragraphs: [
          "Remember that your chat partner may be speaking their second or third language, using slower mobile internet, or joining from a completely different time zone. Speak at a steady pace, give people an extra beat to reply, and keep humor light and inclusive. If a conversation doesn't click, a polite 'Nice meeting you, have a good one!' before clicking Next leaves everyone in a better mood.",
        ],
      },
    ],
  },
  {
    slug: "ai-content-moderation-explained",
    title: "How Real-Time Moderation Works in Modern Video Platforms",
    description:
      "An inside look at how automated frame analysis, behavioral signals, text filtering, and human trust teams keep anonymous chat spaces safe without storing calls.",
    category: "Safety",
    readingTime: "6 min read",
    publishedAt: "2026-12-06",
    updatedAt: "2026-12-10",
    author: "NexusRandom Trust & Safety Team",
    keyTakeaways: [
      "Modern moderation combines lightweight automated safety checks, user reporting, and trained human review.",
      "Volatile in-memory safety inspection avoids archiving private video calls on persistent servers.",
      "Behavioral signals—like rapid multi-user skips or repeated reports—help isolate bad actors before they disrupt more users.",
      "Cryptographic salted IP hashing allows repeat-ban enforcement without storing plaintext personal records.",
    ],
    sections: [
      {
        heading: "1. The Challenge of Moderating Live Anonymous Video",
        paragraphs: [
          "Traditional social networks moderate posts after they are uploaded to a database. Live one-on-one video chat cannot wait hours for post-hoc review: if a bad actor broadcasts prohibited content, harm happens in real time unless systems react within seconds.",
          "At the same time, privacy-conscious users expect that their normal, respectful conversations are not being recorded into permanent video archives. Effective trust-and-safety engineering balances rapid harm prevention with strict data minimization.",
        ],
      },
      {
        heading: "2. Multi-Signal Detection: Video, Text, and Behavior",
        paragraphs: [
          "No single check catches every policy violation accurately. Reliable moderation relies on combining three complementary layers:",
        ],
        bullets: [
          "Text & link filtering: Real-time inspection of chat messages flags abusive slurs, phishing URLs, and automated spam patterns before delivery.",
          "Community reporting triggers: One-click user reports carry contextual metadata so repeat offenders across multiple sessions are prioritized immediately.",
          "Behavioral heuristics: Rapidly connecting and disconnecting, triggering multiple reports in a short window, or bypassing rate limits automatically escalates a connection for review.",
        ],
      },
      {
        heading: "3. Human Oversight and Appeal Fairness",
        paragraphs: [
          "Automated classifiers are fast, but context matters. A shirtless beach backdrop, an accidental camera bump, or a harmless costume can sometimes look ambiguous to automated heuristics. Human moderators review escalated reports, evaluate patterns of behavior, and handle appeals when someone believes an automated ban was triggered in error.",
        ],
      },
      {
        heading: "4. Enforcing Bans Without User Accounts",
        paragraphs: [
          "When a platform does not require email addresses or passwords, enforcement relies on network-level signals handled responsibly. Rather than keeping plaintext IP logs indefinitely, NexusRandom hashes identifiers using salted SHA-256 cryptography solely to block banned connections from re-entering the queue—protecting everyday users' anonymity while holding policy violators accountable.",
        ],
      },
    ],
  },
];

export function getGuideBySlug(slug: string): GuideArticle | undefined {
  return GUIDE_ARTICLES.find((article) => article.slug === slug);
}
