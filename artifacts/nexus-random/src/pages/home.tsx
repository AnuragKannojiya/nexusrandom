import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Loader2, Users, AlertTriangle, MessageSquare, Video, VideoOff,
  StopCircle, SkipForward, Mic, MicOff, Tag, X,
  Shield, Lock, Globe, Zap, Eye, HelpCircle, ChevronDown, BookOpen, ArrowRight,
} from "lucide-react";
import { Link } from "wouter";
import { getSocket } from "@/lib/socket";
import { WebRTCManager } from "@/lib/webrtc";
import { useGetPlatformStats, useCheckBanStatus } from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ReportDialog } from "@/components/report-dialog";
import { SiteHeader } from "@/components/site-header";
import { PageHead } from "@/components/page-head";
import { STATIC_ROUTE_META } from "@/lib/seo";
import { GUIDE_ARTICLES } from "@/lib/guides-data";
import { useAgeGate } from "@/components/age-gate";
import { useToast } from "@/hooks/use-toast";

type ChatState = "landing" | "searching" | "chatting";

interface Message {
  id: string;
  text: string;
  from: "you" | "stranger";
  timestamp: number;
}

const POPULAR_TAGS = ["gaming", "music", "anime", "movies", "sports", "tech", "art", "travel", "food", "fitness"];
const AUTO_NEXT_DELAY = 3;

export default function Home({ onChatActiveChange }: { onChatActiveChange?: (active: boolean) => void }) {
  const [chatState, setChatState] = useState<ChatState>("landing");
  const { requireVerification } = useAgeGate();
  const homeMeta = STATIC_ROUTE_META["/"];
  const [onlineCount, setOnlineCount] = useState<number>(0);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [tagInput, setTagInput] = useState("");
  const [interests, setInterests] = useState<string[]>([]);
  const [strangerTyping, setStrangerTyping] = useState(false);
  const [strangerName, setStrangerName] = useState("Stranger");
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [isReportOpen, setIsReportOpen] = useState(false);
  const [hasLocalStream, setHasLocalStream] = useState(false);
  const [hasRemoteStream, setHasRemoteStream] = useState(false);
  const [disconnected, setDisconnected] = useState(false);
  const [autoNextCountdown, setAutoNextCountdown] = useState(0);
  const [videoEnabled, setVideoEnabled] = useState(true);
  const [audioEnabled, setAudioEnabled] = useState(true);

  const webrtcRef = useRef<WebRTCManager>(new WebRTCManager());
  const localVideoRef = useRef<HTMLVideoElement | null>(null);
  const remoteVideoRef = useRef<HTMLVideoElement | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const typingTimeoutRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const autoNextTimerRef = useRef<ReturnType<typeof setInterval> | undefined>(undefined);
  const lastTypingEmitRef = useRef<number>(0);
  const interestsRef = useRef<string[]>([]);
  const videoEnabledRef = useRef<boolean>(true);
  const audioEnabledRef = useRef<boolean>(true);
  const { toast } = useToast();

  const { data: stats } = useGetPlatformStats();
  const { data: banStatus, refetch: refetchBanStatus } = useCheckBanStatus();

  useEffect(() => {
    if (stats?.onlineUsers) setOnlineCount(stats.onlineUsers);
  }, [stats]);

  useEffect(() => {
    interestsRef.current = interests;
  }, [interests]);

  useEffect(() => {
    videoEnabledRef.current = videoEnabled;
  }, [videoEnabled]);

  useEffect(() => {
    audioEnabledRef.current = audioEnabled;
  }, [audioEnabled]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, strangerTyping, disconnected]);

  useEffect(() => {
    return () => {
      if (autoNextTimerRef.current) clearInterval(autoNextTimerRef.current);
      if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current);
      getSocket().emit("leaveQueue");
      webrtcRef.current.close();
    };
  }, []);

  useEffect(() => {
    onChatActiveChange?.(chatState !== "landing");
  }, [chatState, onChatActiveChange]);

  // Keep local video element in sync with the WebRTC manager local stream
  useEffect(() => {
    if (chatState === "chatting" && localVideoRef.current) {
      const stream = webrtcRef.current.getLocalStream();
      if (stream && localVideoRef.current.srcObject !== stream) {
        localVideoRef.current.srcObject = stream;
        localVideoRef.current.muted = true;
        localVideoRef.current.defaultMuted = true;
        localVideoRef.current.play().catch((err) => console.warn("Local video play failed:", err));
      }
    }
  }, [chatState, hasLocalStream]);

  const setLocalVideoRef = useCallback((el: HTMLVideoElement | null) => {
    localVideoRef.current = el;
    if (el) {
      el.muted = true; // Ensure programmatically muted for browser autoplay compliance
      el.defaultMuted = true;
      const stream = webrtcRef.current.getLocalStream();
      if (stream) {
        el.srcObject = stream;
        el.play().catch((err) => console.warn("Local video play failed:", err));
      }
    }
  }, [chatState]);

  const setRemoteVideoRef = useCallback((el: HTMLVideoElement | null) => {
    remoteVideoRef.current = el;
    if (el) {
      const stream = webrtcRef.current.getRemoteStream();
      if (stream) {
        el.srcObject = stream;
        el.play().catch(() => {});
      }
    }
  }, []);

  const attachLocalStream = useCallback((stream: MediaStream | null) => {
    if (stream) {
      stream.getVideoTracks().forEach((t) => (t.enabled = videoEnabledRef.current));
      stream.getAudioTracks().forEach((t) => (t.enabled = audioEnabledRef.current));
    }
    setHasLocalStream(!!stream);
    if (localVideoRef.current && stream) {
      localVideoRef.current.srcObject = stream;
      localVideoRef.current.muted = true;
      localVideoRef.current.defaultMuted = true;
      localVideoRef.current.play().catch((err) => console.warn("Local video play failed:", err));
    }
  }, []);

  const attachRemoteStream = useCallback((stream: MediaStream) => {
    setHasRemoteStream(true);
    if (remoteVideoRef.current) {
      remoteVideoRef.current.srcObject = stream;
      remoteVideoRef.current.play().catch(() => {});
    }
  }, []);

  const startAutoNextCountdown = useCallback(() => {
    setAutoNextCountdown(AUTO_NEXT_DELAY);
    if (autoNextTimerRef.current) clearInterval(autoNextTimerRef.current);
    let remaining = AUTO_NEXT_DELAY;
    autoNextTimerRef.current = setInterval(() => {
      remaining--;
      setAutoNextCountdown(remaining);
      if (remaining <= 0) {
        clearInterval(autoNextTimerRef.current);
        autoNextTimerRef.current = undefined;
        doSkip();
      }
    }, 1000);
  }, []);

  const cancelAutoNext = () => {
    if (autoNextTimerRef.current) {
      clearInterval(autoNextTimerRef.current);
      autoNextTimerRef.current = undefined;
    }
    setAutoNextCountdown(0);
  };

  const doSkip = useCallback(() => {
    cancelAutoNext();
    webrtcRef.current.closePeerConnection();
    setHasRemoteStream(false);
    setDisconnected(false);
    setChatState("searching");
    setMessages([]);
    if (remoteVideoRef.current) remoteVideoRef.current.srcObject = null;
    getSocket().emit("skip", { interests: interestsRef.current });
  }, []);

  const doStop = useCallback(() => {
    cancelAutoNext();
    getSocket().emit("leaveQueue");
    webrtcRef.current.close();
    setHasLocalStream(false);
    setHasRemoteStream(false);
    setDisconnected(false);
    setMessages([]);
    setSessionId(null);
    if (localVideoRef.current) localVideoRef.current.srcObject = null;
    if (remoteVideoRef.current) remoteVideoRef.current.srcObject = null;
    setChatState("landing");
  }, []);

  useEffect(() => {
    const socket = getSocket();

    socket.on("onlineCount", (count: number) => setOnlineCount(count));

    socket.on("matched", async (data: { sessionId: string; strangerName: string; startWebRTC: boolean }) => {
      cancelAutoNext();
      setSessionId(data.sessionId);
      setStrangerName(data.strangerName);
      setChatState("chatting");
      setMessages([]);
      setDisconnected(false);
      setHasRemoteStream(false);
      if (remoteVideoRef.current) remoteVideoRef.current.srcObject = null;

      const mgr = webrtcRef.current;
      mgr.closePeerConnection();

      mgr.onRemoteStream((stream) => {
        console.log("[UI] Remote stream received");
        attachRemoteStream(stream);
      });

      const stream = await mgr.acquireLocalStream();
      attachLocalStream(stream);

      await mgr.createPeerConnection(data.startWebRTC);
    });

    socket.on("chatMessage", (data: { text: string; from: "you" | "stranger" }) => {
      setMessages((prev) => [
        ...prev,
        { id: `${Date.now()}-${Math.random()}`, text: data.text, from: data.from, timestamp: Date.now() },
      ]);
      setStrangerTyping(false);
      setTimeout(() => {
        if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
      }, 50);
    });

    socket.on("strangerTyping", () => {
      setStrangerTyping(true);
      if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current);
      typingTimeoutRef.current = setTimeout(() => setStrangerTyping(false), 3000);
    });

    socket.on("strangerLeft", () => {
      setDisconnected(true);
      webrtcRef.current.closePeerConnection();
      setHasRemoteStream(false);
      if (remoteVideoRef.current) remoteVideoRef.current.srcObject = null;
      startAutoNextCountdown();
    });

    socket.on("webrtcOffer", (data: { offer: RTCSessionDescriptionInit }) => {
      console.log("[UI] Received offer");
      webrtcRef.current.handleOffer(data.offer);
    });
    socket.on("webrtcAnswer", (data: { answer: RTCSessionDescriptionInit }) => {
      console.log("[UI] Received answer");
      webrtcRef.current.handleAnswer(data.answer);
    });
    socket.on("webrtcIceCandidate", (data: { candidate: RTCIceCandidateInit }) => {
      webrtcRef.current.handleIceCandidate(data.candidate);
    });
    socket.on("skipRateLimited", () => {
      toast({
        title: "Slow down a bit",
        description: "Please wait a few seconds before skipping again.",
      });
    });
    socket.on("banned", () => {
      cancelAutoNext();
      webrtcRef.current.close();
      setHasLocalStream(false);
      setHasRemoteStream(false);
      setChatState("landing");
      refetchBanStatus();
    });

    return () => {
      socket.off("onlineCount");
      socket.off("matched");
      socket.off("chatMessage");
      socket.off("strangerTyping");
      socket.off("strangerLeft");
      socket.off("webrtcOffer");
      socket.off("webrtcAnswer");
      socket.off("webrtcIceCandidate");
      socket.off("skipRateLimited");
      socket.off("banned");
    };
  }, [startAutoNextCountdown, attachLocalStream, attachRemoteStream, toast, refetchBanStatus]);

  const handleStartChat = () => {
    requireVerification(() => {
      setChatState("searching");
      webrtcRef.current.acquireLocalStream().then((stream) => {
        attachLocalStream(stream);
      });
      getSocket().emit("joinQueue", { interests: interestsRef.current });
    });
  };

  const addTag = (tag: string) => {
    const cleaned = tag.toLowerCase().trim().replace(/[^a-z0-9]/g, "");
    if (!cleaned || interests.includes(cleaned) || interests.length >= 8) return;
    setInterests((prev) => [...prev, cleaned]);
  };

  const removeTag = (tag: string) => setInterests((prev) => prev.filter((t) => t !== tag));

  const handleTagKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      addTag(tagInput);
      setTagInput("");
    } else if (e.key === "Backspace" && !tagInput && interests.length > 0) {
      setInterests((prev) => prev.slice(0, -1));
    }
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim() || disconnected) return;
    getSocket().emit("chatMessage", { text: inputValue.trim() });
    setInputValue("");
    setTimeout(() => {
      if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }, 50);
  };

  const handleTyping = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
    const now = Date.now();
    if (now - lastTypingEmitRef.current > 1500) {
      lastTypingEmitRef.current = now;
      getSocket().emit("typing");
    }
  };

  const toggleVideo = () => {
    const stream = webrtcRef.current.getLocalStream();
    if (!stream) return;
    stream.getVideoTracks().forEach((t) => (t.enabled = !videoEnabled));
    setVideoEnabled((v) => !v);
  };

  const toggleAudio = () => {
    const stream = webrtcRef.current.getLocalStream();
    if (!stream) return;
    stream.getAudioTracks().forEach((t) => (t.enabled = !audioEnabled));
    setAudioEnabled((a) => !a);
  };

  if (banStatus?.banned) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <Card className="w-full max-w-md border-destructive/50 bg-black/50 backdrop-blur-xl">
          <CardHeader>
            <div className="flex items-center gap-3 text-destructive">
              <AlertTriangle className="w-8 h-8" />
              <CardTitle className="text-2xl">Access Denied</CardTitle>
            </div>
            <CardDescription className="text-destructive/80 text-lg mt-2">
              Your connection has been banned from NexusRandom.
            </CardDescription>
          </CardHeader>
          <CardContent>
            {banStatus.reason && (
              <div className="bg-destructive/10 p-4 rounded-md border border-destructive/20 mt-4">
                <p className="font-semibold mb-1">Reason:</p>
                <p>{banStatus.reason}</p>
              </div>
            )}
            {banStatus.expiresAt && (
              <p className="text-sm text-muted-foreground mt-4">
                Expires: {new Date(banStatus.expiresAt).toLocaleString()}
              </p>
            )}
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className={`flex flex-col relative bg-background ${chatState === "chatting" ? "h-[100dvh] overflow-hidden" : "min-h-[100dvh]"}`}>
      <PageHead
        title={homeMeta.title}
        description={homeMeta.description}
        canonicalPath={homeMeta.canonicalPath}
        ogType={homeMeta.ogType}
      />

      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-primary/20 blur-[120px] rounded-full mix-blend-screen" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-accent/20 blur-[120px] rounded-full mix-blend-screen" />
      </div>

      <SiteHeader
        onlineCount={onlineCount}
        compact={chatState === "chatting"}
        hideNav={chatState !== "landing"}
      />

      <main className={`flex-1 relative z-10 flex justify-center overflow-hidden min-h-0 ${chatState === "chatting" ? "items-stretch p-1 sm:p-1.5 lg:px-2 lg:py-1" : "items-start p-2 sm:p-3 lg:px-3 lg:py-2"}`}>
        <AnimatePresence initial={false} mode="wait">

          {chatState === "landing" && (
            <motion.div
              key="landing"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-6xl text-center space-y-10 sm:space-y-14 py-6 sm:py-10"
            >

              {/* ═══ HERO: Split layout ═══ */}
              <section className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center text-left">
                {/* Left: Text + CTA */}
                <div className="space-y-5 sm:space-y-6 text-center lg:text-left">
                  <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tighter text-white leading-[1.1]">
                    Meet New People{" "}
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
                      Anytime, Anywhere
                    </span>
                  </h1>
                  <p className="text-sm sm:text-base md:text-lg text-muted-foreground max-w-lg mx-auto lg:mx-0">
                    Random Video Chat • Live Text Chat • 100% Free
                  </p>

                  {/* Trust badges */}
                  <div className="flex flex-wrap justify-center lg:justify-start gap-3 sm:gap-4">
                    {[
                      { icon: <Users className="w-3.5 h-3.5" />, label: "No Sign-Up", sub: "Required" },
                      { icon: <Zap className="w-3.5 h-3.5" />, label: "100% Free", sub: "No Hidden Charges" },
                      { icon: <MessageSquare className="w-3.5 h-3.5" />, label: "No Limits", sub: "Chat Unlimited" },
                      { icon: <Shield className="w-3.5 h-3.5" />, label: "Safe & Secure", sub: "AI Monitored" },
                    ].map((badge) => (
                      <div key={badge.label} className="flex items-center gap-2 text-left">
                        <div className="w-7 h-7 rounded-lg bg-primary/15 border border-primary/30 flex items-center justify-center text-primary shrink-0">
                          {badge.icon}
                        </div>
                        <div>
                          <p className="text-[11px] sm:text-xs font-semibold text-white leading-tight">{badge.label}</p>
                          <p className="text-[9px] sm:text-[10px] text-muted-foreground leading-tight">{badge.sub}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Interest tags (compact) */}
                  <div className="bg-white/5 border border-white/10 rounded-2xl p-4 space-y-2.5">
                    <label htmlFor="interest-input" className="flex items-center gap-2 text-xs sm:text-sm font-medium text-white cursor-pointer">
                      <Tag className="w-3.5 h-3.5 text-primary" />
                      <span>Add Interests</span>
                      <span className="text-muted-foreground font-normal text-xs">(optional)</span>
                    </label>
                    {interests.length > 0 && (
                      <div className="flex flex-wrap gap-1.5" aria-label="Selected interests">
                        {interests.map((tag) => (
                          <span key={tag} className="inline-flex items-center gap-1.5 bg-primary/20 border border-primary/40 text-primary text-xs px-2.5 py-0.5 rounded-full font-medium">
                            #{tag}
                            <button onClick={() => removeTag(tag)} className="hover:text-white transition-colors p-0.5" aria-label={`Remove ${tag}`}>
                              <X className="w-3 h-3" />
                            </button>
                          </span>
                        ))}
                      </div>
                    )}
                    <div className="flex gap-2">
                      <input
                        id="interest-input"
                        type="text"
                        value={tagInput}
                        onChange={(e) => setTagInput(e.target.value)}
                        onKeyDown={handleTagKeyDown}
                        placeholder="Type keyword and press Enter..."
                        maxLength={20}
                        className="flex-1 bg-black/30 border border-white/10 rounded-xl px-3 py-2 text-white placeholder:text-muted-foreground text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-primary"
                      />
                      <button onClick={() => { addTag(tagInput); setTagInput(""); }} className="px-3 py-2 bg-primary/20 border border-primary/40 text-primary rounded-xl text-xs font-medium hover:bg-primary/30 transition-colors">
                        Add
                      </button>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {POPULAR_TAGS.filter((t) => !interests.includes(t)).slice(0, 6).map((tag) => (
                        <button key={tag} onClick={() => addTag(tag)} className="text-[10px] text-muted-foreground border border-white/10 px-2 py-0.5 rounded-full hover:border-primary/50 hover:text-primary transition-all">
                          +{tag}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* CTA Button */}
                  <div>
                    <Button
                      size="lg"
                      onClick={handleStartChat}
                      className="h-14 sm:h-16 px-10 sm:px-14 text-base sm:text-lg font-bold bg-primary hover:bg-primary/90 text-black rounded-full shadow-[0_0_30px_rgba(0,255,255,0.4)] hover:shadow-[0_0_50px_rgba(0,255,255,0.6)] transition-all w-full sm:w-auto"
                    >
                      <Video className="w-5 h-5 mr-2" />
                      Start Chatting Now
                    </Button>
                    <p className="text-[10px] text-muted-foreground mt-2 italic">Just One Click!</p>
                    {interests.length > 0 && (
                      <p className="text-[10px] text-muted-foreground mt-1">
                        Matching: {interests.map((t) => `#${t}`).join(", ")}
                      </p>
                    )}
                  </div>
                </div>

                {/* Right: Chat UI Mockup Preview */}
                <div className="hidden lg:block">
                  <div className="relative">
                    {/* Video Chat Mockup */}
                    <div className="bg-card/60 border border-white/10 rounded-2xl overflow-hidden backdrop-blur-xl shadow-2xl shadow-primary/10">
                      {/* Mockup Header */}
                      <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/10 bg-black/40">
                        <div className="flex items-center gap-2">
                          <div className="w-5 h-5 rounded-full bg-primary/20 border border-primary/50 flex items-center justify-center">
                            <Video className="w-2.5 h-2.5 text-primary" />
                          </div>
                          <span className="text-xs font-bold text-white">NEXUS<span className="text-primary">RANDOM</span></span>
                        </div>
                        <div className="flex items-center gap-1.5 bg-primary/10 border border-primary/30 px-2 py-0.5 rounded-full">
                          <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                          <span className="text-[10px] font-medium text-primary">
                            {onlineCount > 0 ? `${onlineCount.toLocaleString()} Online` : "WebRTC Live"}
                          </span>
                        </div>
                      </div>

                      {/* Mockup Video Area */}
                      <div className="relative aspect-[16/10] bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 overflow-hidden">
                        {/* Main "stranger" video — girl avatar */}
                        <img
                          src="/girl-avatar.jpg"
                          alt="Video chat preview showing a friendly stranger"
                          className="w-full h-full object-cover"
                          width={600}
                          height={403}
                          fetchPriority="high"
                          decoding="async"
                        />

                        {/* PiP "you" preview — boy avatar */}
                        <div className="absolute bottom-3 right-3 w-28 h-20 rounded-xl border-2 border-primary/40 overflow-hidden shadow-2xl">
                          <img
                            src="/boy-avatar.jpg"
                            alt="Your video preview"
                            className="w-full h-full object-cover"
                            width={300}
                            height={224}
                            loading="lazy"
                            decoding="async"
                          />
                          <div className="absolute bottom-1 left-1 bg-black/60 backdrop-blur-md px-1.5 py-0.5 rounded text-[9px] font-medium text-white flex items-center gap-1">
                            <div className="w-1 h-1 rounded-full bg-primary" />
                            You
                          </div>
                        </div>

                        {/* Status label */}
                        <div className="absolute top-2.5 left-2.5 bg-black/60 backdrop-blur-md px-2 py-0.5 rounded-lg border border-white/10 text-[10px] font-medium text-white flex items-center gap-1.5">
                          <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                          Stranger
                        </div>
                      </div>

                      {/* Mockup Controls */}
                      <div className="flex items-center justify-center gap-3 py-3 bg-black/40 border-t border-white/10">
                        {[
                          { icon: <Video className="w-3.5 h-3.5" />, color: "text-white" },
                          { icon: <Mic className="w-3.5 h-3.5" />, color: "text-white" },
                          { icon: <StopCircle className="w-3.5 h-3.5" />, color: "text-red-400", bg: "bg-red-500/20 border-red-500/30" },
                          { icon: <SkipForward className="w-3.5 h-3.5" />, color: "text-white" },
                        ].map((ctrl, i) => (
                          <div key={i} className={`w-9 h-9 rounded-full ${ctrl.bg || "bg-white/10 border-white/10"} border flex items-center justify-center ${ctrl.color}`}>
                            {ctrl.icon}
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Floating Chat Preview */}
                    <div className="absolute -right-4 top-8 w-48 bg-card/80 border border-white/10 rounded-xl backdrop-blur-xl shadow-xl overflow-hidden">
                      <div className="px-3 py-2 border-b border-white/10 bg-black/30 text-[10px] font-semibold text-white">Live Chat</div>
                      <div className="p-2.5 space-y-2">
                        <div className="flex justify-start"><span className="bg-white/10 text-white text-[10px] px-2.5 py-1.5 rounded-xl rounded-tl-sm max-w-[85%]">Hey! 👋</span></div>
                        <div className="flex justify-end"><span className="bg-primary text-black text-[10px] px-2.5 py-1.5 rounded-xl rounded-tr-sm max-w-[85%]">Hi there! 😊</span></div>
                        <div className="flex justify-start"><span className="bg-white/10 text-white text-[10px] px-2.5 py-1.5 rounded-xl rounded-tl-sm max-w-[85%]">Where are you from?</span></div>
                        <div className="flex justify-end"><span className="bg-primary text-black text-[10px] px-2.5 py-1.5 rounded-xl rounded-tr-sm max-w-[85%]">I'm from India 🇮🇳</span></div>
                        <div className="flex justify-start"><span className="bg-white/10 text-white text-[10px] px-2.5 py-1.5 rounded-xl rounded-tl-sm max-w-[85%]">Nice! Let's talk more 😄</span></div>
                      </div>
                      <div className="px-2.5 pb-2.5">
                        <div className="flex gap-1.5">
                          <div className="flex-1 bg-white/5 border border-white/10 rounded-lg px-2 py-1.5 text-[9px] text-muted-foreground">Type a message...</div>
                          <div className="w-6 h-6 rounded-lg bg-primary/20 flex items-center justify-center">
                            <MessageSquare className="w-3 h-3 text-primary" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* ═══ SAFETY NOTICE ═══ */}
              <section className="w-full max-w-4xl mx-auto bg-primary/5 border border-primary/20 rounded-2xl p-3 sm:p-4" aria-label="Platform safety notice">
                <div className="flex items-start gap-2.5">
                  <div className="mt-0.5 w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-primary/20 border border-primary/40 flex items-center justify-center shrink-0">
                    <AlertTriangle className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-primary" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs sm:text-sm font-semibold text-white">🛡️ Monitored & Safe Platform</p>
                    <p className="text-[10px] sm:text-xs text-muted-foreground leading-relaxed">
                      All chats are actively monitored by AI and human moderators. Nudity, harassment, and illegal content are <span className="text-red-400 font-semibold">strictly prohibited</span> and result in immediate permanent bans. By using NexusRandom, you agree to our{" "}
                      <Link href="/terms" className="text-primary hover:underline">Terms of Service</Link>,{" "}
                      <Link href="/privacy" className="text-primary hover:underline">Privacy Policy</Link>, and{" "}
                      <Link href="/guidelines" className="text-primary hover:underline">Community Guidelines</Link>.
                      You must be <span className="text-white font-semibold">18+ years old</span> to use this service.
                    </p>
                  </div>
                </div>
              </section>

              {/* ═══ FEATURE CARDS (like reference image) ═══ */}
              <section className="w-full max-w-5xl mx-auto" aria-label="Platform features">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4">
                  {/* Smart Matching */}
                  <article className="bg-white/5 border border-white/10 rounded-2xl p-5 backdrop-blur-sm space-y-3">
                    <h3 className="font-bold text-white text-sm sm:text-base">Smart Matching</h3>
                    <p className="text-xs text-muted-foreground leading-relaxed">Find the right people using interest-based filters you care about.</p>
                    <div className="space-y-2 pt-1">
                      <div className="flex items-center gap-2 text-xs"><Tag className="w-3.5 h-3.5 text-primary shrink-0" /><span className="text-white">Interest Based</span></div>
                      <div className="flex items-center gap-2 text-xs"><Zap className="w-3.5 h-3.5 text-accent shrink-0" /><span className="text-white">Instant Pairing</span></div>
                      <div className="flex items-center gap-2 text-xs"><Globe className="w-3.5 h-3.5 text-primary shrink-0" /><span className="text-white">190+ Countries</span></div>
                    </div>
                  </article>

                  {/* Unlimited Connections */}
                  <article className="bg-white/5 border border-white/10 rounded-2xl p-5 backdrop-blur-sm space-y-3">
                    <h3 className="font-bold text-white text-sm sm:text-base">Unlimited Connections</h3>
                    <p className="text-xs text-muted-foreground leading-relaxed">No limits, no restrictions. Keep connecting, keep exploring.</p>
                    <div className="flex items-center justify-center py-3">
                      <div className="relative">
                        <div className="w-14 h-14 rounded-full bg-gradient-to-br from-primary/30 to-accent/30 border border-primary/40 flex items-center justify-center">
                          <Users className="w-6 h-6 text-primary" />
                        </div>
                        <div className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-accent/30 border border-accent/50 flex items-center justify-center">
                          <Zap className="w-3 h-3 text-accent" />
                        </div>
                      </div>
                    </div>
                    <p className="text-[10px] text-center text-muted-foreground">Skip • Match • Connect<br />As much as you want!</p>
                  </article>

                  {/* Live Chat While Video Chat */}
                  <article className="bg-gradient-to-br from-accent/10 to-primary/10 border border-accent/20 rounded-2xl p-5 backdrop-blur-sm space-y-3">
                    <h3 className="font-bold text-white text-sm sm:text-base">Live Chat While You Video Chat</h3>
                    <p className="text-xs text-muted-foreground leading-relaxed">Enjoy real-time text conversations alongside video.</p>
                    <div className="space-y-2 pt-1">
                      <div className="flex items-center gap-2 text-xs"><MessageSquare className="w-3.5 h-3.5 text-primary shrink-0" /><span className="text-white">Live Text Chat</span></div>
                      <div className="flex items-center gap-2 text-xs"><Zap className="w-3.5 h-3.5 text-accent shrink-0" /><span className="text-white">Instant Messaging</span></div>
                      <div className="flex items-center gap-2 text-xs"><Lock className="w-3.5 h-3.5 text-primary shrink-0" /><span className="text-white">Private & Secure</span></div>
                    </div>
                  </article>

                  {/* Works on Mobile */}
                  <article className="bg-white/5 border border-white/10 rounded-2xl p-5 backdrop-blur-sm space-y-3">
                    <h3 className="font-bold text-white text-sm sm:text-base">Works Perfectly on Mobile</h3>
                    <p className="text-xs text-muted-foreground leading-relaxed">Smooth experience on any device, any screen size.</p>
                    <div className="flex items-center justify-center py-3">
                      <div className="w-12 h-20 rounded-xl bg-white/5 border-2 border-white/20 flex items-center justify-center relative">
                        <div className="w-8 h-12 rounded bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                          <Video className="w-4 h-4 text-primary/60" />
                        </div>
                        <div className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 w-4 h-0.5 rounded-full bg-white/20" />
                      </div>
                    </div>
                  </article>

                  {/* 100% FREE */}
                  <article className="bg-gradient-to-br from-primary/15 to-accent/15 border border-primary/30 rounded-2xl p-5 backdrop-blur-sm space-y-3">
                    <h3 className="text-2xl sm:text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">100% FREE</h3>
                    <div className="space-y-2">
                      {["No Sign-Up", "No Hidden Charges", "No Subscriptions", "No Limits"].map((item) => (
                        <div key={item} className="flex items-center gap-2 text-xs">
                          <div className="w-4 h-4 rounded-full bg-green-500/20 flex items-center justify-center shrink-0">
                            <span className="text-green-400 text-[10px]">✓</span>
                          </div>
                          <span className="text-white font-medium">{item}</span>
                        </div>
                      ))}
                    </div>
                    <p className="text-xs text-primary font-bold pt-1">Just Open, Connect & Enjoy! 🎉</p>
                  </article>
                </div>
              </section>

              {/* ═══ BOTTOM TRUST BAR ═══ */}
              <div className="w-full max-w-4xl mx-auto flex flex-wrap items-center justify-center gap-4 sm:gap-8 py-4 border-t border-white/10">
                <span className="flex items-center gap-2 text-xs sm:text-sm text-muted-foreground">
                  <Globe className="w-4 h-4 text-primary" />
                  Connect with people from around the world 🌍
                </span>
                <span className="flex items-center gap-2 text-xs sm:text-sm text-muted-foreground">
                  <Shield className="w-4 h-4 text-primary" />
                  Safe • Respectful • Real Connections
                </span>
              </div>

              {/* ═══ HOW IT WORKS ═══ */}
              <section className="w-full max-w-3xl mx-auto space-y-4 sm:space-y-6 pt-6 sm:pt-10" aria-label="How NexusRandom works">
                <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-center text-white tracking-tight">
                  How It <span className="text-primary">Works</span>
                </h2>
                <p className="text-sm sm:text-base text-muted-foreground text-center max-w-xl mx-auto">
                  Getting started with NexusRandom takes just seconds. No sign-ups, no downloads, no hassle — just instant human connection from anywhere in the world.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
                  <div className="relative bg-white/5 border border-white/10 rounded-xl p-5 sm:p-6 backdrop-blur-sm text-center">
                    <div className="w-10 h-10 mx-auto mb-3 rounded-full bg-primary/20 border border-primary/40 flex items-center justify-center text-primary font-bold text-lg">1</div>
                    <h3 className="font-semibold text-white text-sm sm:text-base mb-1">Click Start</h3>
                    <p className="text-xs sm:text-sm text-muted-foreground">Hit the Start Chat button and optionally add interest tags to find like-minded people. No account or registration needed.</p>
                  </div>
                  <div className="relative bg-white/5 border border-white/10 rounded-xl p-5 sm:p-6 backdrop-blur-sm text-center">
                    <div className="w-10 h-10 mx-auto mb-3 rounded-full bg-accent/20 border border-accent/40 flex items-center justify-center text-accent font-bold text-lg">2</div>
                    <h3 className="font-semibold text-white text-sm sm:text-base mb-1">Video Chat</h3>
                    <p className="text-xs sm:text-sm text-muted-foreground">You're instantly matched with a random stranger for a live video and text chat session using encrypted WebRTC technology.</p>
                  </div>
                  <div className="relative bg-white/5 border border-white/10 rounded-xl p-5 sm:p-6 backdrop-blur-sm text-center">
                    <div className="w-10 h-10 mx-auto mb-3 rounded-full bg-primary/20 border border-primary/40 flex items-center justify-center text-primary font-bold text-lg">3</div>
                    <h3 className="font-semibold text-white text-sm sm:text-base mb-1">Next or Stop</h3>
                    <p className="text-xs sm:text-sm text-muted-foreground">Enjoy the conversation or skip to the next person in one click. You're always in full control of your experience.</p>
                  </div>
                </div>
              </section>

              {/* ═══ WHY NEXUSRANDOM ═══ */}
              <section className="w-full max-w-3xl mx-auto space-y-4 sm:space-y-6 pt-4 sm:pt-8" aria-label="Why choose NexusRandom">
                <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-center text-white tracking-tight">
                  Why Choose <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">NexusRandom</span>
                </h2>
                <p className="text-sm sm:text-base text-muted-foreground text-center max-w-xl mx-auto">
                  NexusRandom is built from the ground up to be a modern, safer alternative to legacy random chat platforms. Here's what sets us apart from the rest.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
                  <article className="bg-white/5 border border-white/10 rounded-xl p-4 sm:p-5 backdrop-blur-sm">
                    <Shield className="w-5 h-5 text-primary mb-2" />
                    <h3 className="font-semibold text-white text-sm mb-1">AI-Powered Safety</h3>
                    <p className="text-xs text-muted-foreground leading-relaxed">Advanced artificial intelligence systems monitor all video and text interactions in real-time, detecting and preventing inappropriate content before it impacts users.</p>
                  </article>
                  <article className="bg-white/5 border border-white/10 rounded-xl p-4 sm:p-5 backdrop-blur-sm">
                    <Lock className="w-5 h-5 text-accent mb-2" />
                    <h3 className="font-semibold text-white text-sm mb-1">End-to-End Encryption</h3>
                    <p className="text-xs text-muted-foreground leading-relaxed">All video and audio streams are encrypted using DTLS-SRTP encryption via WebRTC. Your conversations travel peer-to-peer and are never recorded or stored on our servers.</p>
                  </article>
                  <article className="bg-white/5 border border-white/10 rounded-xl p-4 sm:p-5 backdrop-blur-sm">
                    <Tag className="w-5 h-5 text-primary mb-2" />
                    <h3 className="font-semibold text-white text-sm mb-1">Interest Matching</h3>
                    <p className="text-xs text-muted-foreground leading-relaxed">Add interest keywords to find people who share your passions. Our smart matching algorithm prioritizes users with common interests for more meaningful conversations.</p>
                  </article>
                  <article className="bg-white/5 border border-white/10 rounded-xl p-4 sm:p-5 backdrop-blur-sm">
                    <Users className="w-5 h-5 text-accent mb-2" />
                    <h3 className="font-semibold text-white text-sm mb-1">Complete Anonymity</h3>
                    <p className="text-xs text-muted-foreground leading-relaxed">No account creation, no email, no phone number — ever. We use salted SHA-256 IP hashing for safety while ensuring your identity remains completely private.</p>
                  </article>
                  <article className="bg-white/5 border border-white/10 rounded-xl p-4 sm:p-5 backdrop-blur-sm">
                    <Globe className="w-5 h-5 text-primary mb-2" />
                    <h3 className="font-semibold text-white text-sm mb-1">Global Network</h3>
                    <p className="text-xs text-muted-foreground leading-relaxed">Connect with people from over 190 countries worldwide. Our distributed STUN/TURN server infrastructure ensures low-latency, high-quality connections regardless of location.</p>
                  </article>
                  <article className="bg-white/5 border border-white/10 rounded-xl p-4 sm:p-5 backdrop-blur-sm">
                    <Zap className="w-5 h-5 text-accent mb-2" />
                    <h3 className="font-semibold text-white text-sm mb-1">Instant Connections</h3>
                    <p className="text-xs text-muted-foreground leading-relaxed">Our real-time signaling server matches you with available users in milliseconds. No waiting rooms, no queues — just immediate live video chat with someone new.</p>
                  </article>
                </div>
              </section>

              {/* ═══ SAFETY FIRST ═══ */}
              <section className="w-full max-w-3xl mx-auto space-y-4 sm:space-y-6 pt-4 sm:pt-8" aria-label="Platform safety">
                <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-center text-white tracking-tight">
                  Safety <span className="text-primary">First</span>
                </h2>
                <div className="bg-primary/5 border border-primary/20 rounded-2xl p-5 sm:p-8 space-y-4">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 rounded-xl bg-primary/20 border border-primary/30 flex items-center justify-center">
                      <Eye className="w-5 h-5 text-primary" />
                    </div>
                    <h3 className="text-lg font-bold text-white">Multi-Layered Protection</h3>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    At NexusRandom, your safety is our highest priority. We employ a comprehensive, multi-layered approach to content moderation that combines cutting-edge artificial intelligence with experienced human moderators to create one of the safest random chat environments available.
                  </p>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Our AI-powered content detection systems analyse video feeds and text messages in real-time, automatically flagging and removing content that violates our strict community guidelines. This includes nudity, sexual content, harassment, hate speech, and any form of illegal activity.
                  </p>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    In addition to automated systems, our team of trained human moderators monitors the platform around the clock, reviewing flagged content and responding to user reports within minutes. Violations result in immediate bans enforced through anonymised IP hashing.
                  </p>
                  <div className="flex flex-wrap gap-2 pt-2">
                    <Link href="/safety" className="inline-flex items-center gap-1.5 text-xs font-medium text-primary hover:underline underline-offset-4">
                      <Shield className="w-3.5 h-3.5" /> Visit Safety Centre
                    </Link>
                    <Link href="/guidelines" className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-primary hover:underline underline-offset-4">
                      <AlertTriangle className="w-3.5 h-3.5" /> Community Guidelines
                    </Link>
                  </div>
                </div>
              </section>

              {/* ═══ FAQ ═══ */}
              <section className="w-full max-w-3xl mx-auto space-y-4 sm:space-y-6 pt-4 sm:pt-8" aria-label="Frequently asked questions">
                <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-center text-white tracking-tight">
                  Frequently Asked <span className="text-primary">Questions</span>
                </h2>
                <p className="text-sm text-muted-foreground text-center max-w-xl mx-auto">
                  Got questions about NexusRandom? Find answers to the most commonly asked questions below, or visit our <Link href="/faq" className="text-primary underline underline-offset-4 hover:text-primary/80">full FAQ page</Link> for more.
                </p>
                <div className="space-y-2">
                  {[
                    {
                      q: "What is NexusRandom?",
                      a: "NexusRandom is a free, anonymous random video and text chat platform that connects you with strangers from around the world in real-time. Using advanced WebRTC technology, NexusRandom provides high-quality, encrypted peer-to-peer video calls without requiring any account registration or personal information."
                    },
                    {
                      q: "Is NexusRandom free to use?",
                      a: "Yes, NexusRandom is completely free to use with no hidden costs, subscriptions, or premium tiers. All features including video chat, text messaging, and interest-based matching are available to every user at no charge."
                    },
                    {
                      q: "Is my video call private and encrypted?",
                      a: "Absolutely. All video and audio connections use DTLS-SRTP encryption via WebRTC, meaning your media streams travel directly peer-to-peer between you and your chat partner. We never record, store, or have access to the content of your conversations."
                    },
                    {
                      q: "How does content moderation work?",
                      a: "NexusRandom uses a combination of advanced AI-powered content detection systems and trained human moderators who monitor the platform 24/7. Our AI analyses video and text in real-time, while our human team reviews flagged content and user reports to ensure a safe experience for everyone."
                    },
                    {
                      q: "Do I need to create an account?",
                      a: "No. NexusRandom is fully anonymous — no account creation, no email, no phone number required. Simply visit the site and click Start Chat. We use anonymised IP hashing for safety purposes, but we never store personal information."
                    },
                    {
                      q: "What should I do if someone behaves inappropriately?",
                      a: "Use the Report button available during any active chat session. Your report is prioritised and reviewed by our moderation team within minutes. You can also click Next to immediately skip to a new person, or Stop to end your session entirely."
                    },
                  ].map((item, i) => (
                    <details key={i} className="group bg-white/5 border border-white/10 rounded-xl overflow-hidden">
                      <summary className="flex items-center justify-between cursor-pointer p-4 sm:p-5 text-sm sm:text-base font-medium text-white hover:bg-white/5 transition-colors list-none">
                        <span className="flex items-center gap-2.5">
                          <HelpCircle className="w-4 h-4 text-primary shrink-0" />
                          {item.q}
                        </span>
                        <ChevronDown className="w-4 h-4 text-muted-foreground group-open:rotate-180 transition-transform shrink-0 ml-2" />
                      </summary>
                      <div className="px-4 sm:px-5 pb-4 sm:pb-5 pt-0 text-xs sm:text-sm text-muted-foreground leading-relaxed">
                        {item.a}
                      </div>
                    </details>
                  ))}
                </div>
                <div className="text-center pt-2">
                  <Link href="/faq" className="text-sm text-primary hover:underline underline-offset-4 font-medium">
                    View all FAQs →
                  </Link>
                </div>
              </section>

              {/* ═══ ABOUT ═══ */}
              <section className="w-full max-w-3xl mx-auto space-y-4 pt-4 sm:pt-8 pb-4" aria-label="About NexusRandom">
                <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-center text-white tracking-tight">
                  About <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">NexusRandom</span>
                </h2>
                <div className="bg-white/5 border border-white/10 rounded-2xl p-5 sm:p-8 space-y-4">
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    NexusRandom was created with a simple but powerful mission: to connect people across the globe through spontaneous, genuine human interaction. In an era of curated social media feeds and algorithmic bubbles, we believe in the magic of unfiltered, real-time conversation with someone you've never met.
                  </p>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Built as a modern, safer alternative to traditional random chat platforms, NexusRandom combines cutting-edge WebRTC video technology with industry-leading AI-powered content moderation. Every connection is encrypted end-to-end, every conversation is monitored for safety, and every user is treated with respect.
                  </p>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Whether you're looking to practise a new language, meet people from different cultures, or simply have a conversation with someone new, NexusRandom provides a secure and welcoming space to do it. Join thousands of users worldwide who choose NexusRandom every day.
                  </p>
                  <div className="flex flex-wrap gap-3 pt-2">
                    <Link href="/about" className="text-xs font-medium text-primary hover:underline underline-offset-4">
                      Learn more about us →
                    </Link>
                    <Link href="/safety" className="text-xs font-medium text-muted-foreground hover:text-primary hover:underline underline-offset-4">
                      Our safety commitment →
                    </Link>
                    <Link href="/contact" className="text-xs font-medium text-muted-foreground hover:text-primary hover:underline underline-offset-4">
                      Contact support →
                    </Link>
                  </div>
                </div>
              </section>

              {/* ═══ FEATURED GUIDES & RESOURCES ═══ */}
              <section className="w-full max-w-5xl mx-auto space-y-5 pt-4 sm:pt-8 pb-4 text-left" aria-label="Video chat guides and resources">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                  <div>
                    <div className="inline-flex items-center gap-1.5 text-xs font-mono text-primary uppercase tracking-wider mb-1">
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>Guides &amp; Resources</span>
                    </div>
                    <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight">
                      Stay Safe &amp; Get More Out of{" "}
                      <span className="text-primary">Live Video Chat</span>
                    </h2>
                  </div>
                  <Link
                    href="/guides"
                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-primary hover:underline underline-offset-4 shrink-0"
                  >
                    Browse all {GUIDE_ARTICLES.length} guides
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {GUIDE_ARTICLES.slice(0, 3).map((guide) => (
                    <article
                      key={guide.slug}
                      className="bg-white/5 border border-white/10 rounded-2xl p-5 flex flex-col justify-between gap-4 hover:border-primary/40 transition-colors"
                    >
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-[11px]">
                          <span className="text-primary font-mono">{guide.category}</span>
                          <span className="text-muted-foreground">{guide.readingTime}</span>
                        </div>
                        <h3 className="text-base font-bold text-white leading-snug">
                          <Link href={`/guides/${guide.slug}`} className="hover:text-primary transition-colors">
                            {guide.title}
                          </Link>
                        </h3>
                        <p className="text-xs text-muted-foreground leading-relaxed">
                          {guide.description}
                        </p>
                      </div>
                      <Link
                        href={`/guides/${guide.slug}`}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline underline-offset-4"
                      >
                        Read guide
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </article>
                  ))}
                </div>
              </section>

            </motion.div>
          )}

          {chatState === "searching" && (
            <motion.div
              key="searching"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              className="flex flex-col items-center justify-center space-y-6"
            >
              <div className="relative w-24 h-24 sm:w-32 sm:h-32 flex items-center justify-center">
                <div className="absolute inset-0 rounded-full border-t-2 border-primary animate-spin" style={{ animationDuration: "1s" }} />
                <div className="absolute inset-2 rounded-full border-r-2 border-accent animate-spin" style={{ animationDuration: "1.5s", animationDirection: "reverse" }} />
                <div className="absolute inset-4 rounded-full border-b-2 border-primary animate-spin" style={{ animationDuration: "2s" }} />
                <Video className="w-6 h-6 sm:w-8 sm:h-8 text-primary animate-pulse" />
              </div>
              <div className="text-center space-y-2">
                <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">Finding a Stranger</h3>
                <p className="text-primary animate-pulse font-mono text-sm sm:text-base">Scanning global network...</p>
                {interests.length > 0 && (
                  <p className="text-[10px] sm:text-xs text-muted-foreground">
                    Looking for: {interests.map((t) => `#${t}`).join(" ")}
                  </p>
                )}
              </div>
              <Button variant="outline" onClick={doStop} className="mt-6 sm:mt-8 border-white/20 hover:bg-white/10 text-white rounded-full px-6 sm:px-8 text-xs sm:text-sm h-9 sm:h-10">
                CANCEL
              </Button>
            </motion.div>
          )}

          {chatState === "chatting" && (
            <motion.div
              key="chatting"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="w-full h-full flex flex-col lg:grid lg:grid-cols-12 gap-0.5 lg:gap-1"
            >
              <div className="h-[42dvh] sm:h-[48dvh] lg:col-span-9 lg:h-full flex flex-col gap-0.5 min-h-0 overflow-hidden">
                <div className="flex-1 relative overflow-hidden bg-black/80 border border-border/50 rounded-md lg:rounded-lg shadow-lg">
                  {/* Stranger video — full size main screen */}
                  <video
                    ref={setRemoteVideoRef}
                    autoPlay
                    playsInline
                    className="w-full h-full object-contain"
                  />
                  {!hasRemoteStream && !disconnected && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/90 p-4 text-center">
                      <Loader2 className="w-6 h-6 sm:w-8 sm:h-8 text-primary animate-spin mb-3" />
                      <span className="text-muted-foreground font-medium text-sm sm:text-base">{strangerName}</span>
                      <span className="text-[10px] sm:text-xs text-muted-foreground/70 mt-1">Connecting video...</span>
                    </div>
                  )}
                  {disconnected && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/95 p-4 text-center">
                      <VideoOff className="w-8 h-8 sm:w-10 sm:h-10 text-muted-foreground mb-2 sm:mb-3" />
                      <span className="text-white font-semibold text-sm sm:text-base">Stranger left</span>
                      <span className="text-primary text-xs sm:text-sm mt-1 sm:mt-2 font-mono">
                        Finding next in {autoNextCountdown}s...
                      </span>
                      <div className="flex gap-2 mt-3 sm:mt-4">
                        <button
                          onClick={doSkip}
                          className="px-3.5 py-1.5 sm:px-4 sm:py-2 bg-primary text-black text-xs sm:text-sm font-bold rounded-lg hover:bg-primary/90"
                        >
                          Find Now
                        </button>
                        <button
                          onClick={() => { cancelAutoNext(); doStop(); }}
                          className="px-3.5 py-1.5 sm:px-4 sm:py-2 bg-white/10 text-white text-xs sm:text-sm rounded-lg hover:bg-white/20"
                        >
                          Stop
                        </button>
                      </div>
                    </div>
                  )}
                  {!disconnected && (
                    <div className="absolute top-2.5 left-2.5 sm:top-3 sm:left-3 bg-black/60 backdrop-blur-md px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-lg border border-white/10 text-[10px] sm:text-xs font-medium text-white flex items-center gap-1.5">
                      <div className={`w-1.5 h-1.5 rounded-full ${hasRemoteStream ? "bg-green-400 animate-pulse" : "bg-yellow-400"}`} />
                      {strangerName}
                    </div>
                  )}

                  {/* Camera & mic controls — bottom centre of main screen */}
                  <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5 sm:bottom-4 sm:gap-2">
                    <button
                      onClick={toggleVideo}
                      title={videoEnabled ? "Disable camera" : "Enable camera"}
                      className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-black/70 border border-white/10 flex items-center justify-center hover:bg-black transition-colors"
                    >
                      {videoEnabled
                        ? <Video className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white" />
                        : <VideoOff className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-destructive" />}
                    </button>
                    <button
                      onClick={toggleAudio}
                      title={audioEnabled ? "Mute mic" : "Unmute mic"}
                      className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-black/70 border border-white/10 flex items-center justify-center hover:bg-black transition-colors"
                    >
                      {audioEnabled
                        ? <Mic className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white" />
                        : <MicOff className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-destructive" />}
                    </button>
                  </div>

                  {/* Your video — floating PiP in bottom-right corner */}
                  <div className="absolute bottom-3 right-3 w-24 h-20 sm:bottom-4 sm:right-4 sm:w-44 sm:h-32 rounded-xl overflow-hidden border-2 border-primary/40 shadow-2xl z-10 bg-black/80">
                    <video
                      ref={setLocalVideoRef}
                      autoPlay
                      playsInline
                      muted={true}
                      className="w-full h-full object-cover transform -scale-x-100"
                    />
                    {!hasLocalStream && (
                      <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/90">
                        <VideoOff className="w-4 h-4 sm:w-5 sm:h-5 text-muted-foreground mb-1" />
                        <span className="text-muted-foreground text-[9px] sm:text-xs">You</span>
                      </div>
                    )}
                    {hasLocalStream && !videoEnabled && (
                      <div className="absolute inset-0 flex items-center justify-center bg-black/80">
                        <VideoOff className="w-4 h-4 sm:w-5 sm:h-5 text-muted-foreground" />
                      </div>
                    )}
                    <div className="absolute bottom-1 left-1 sm:bottom-1.5 sm:left-1.5 bg-black/60 backdrop-blur-md px-1 sm:px-1.5 py-0.5 rounded text-[8px] sm:text-[10px] font-medium text-white flex items-center gap-1">
                      <div className="w-1 h-1 rounded-full bg-primary" />
                      You
                    </div>
                  </div>
                </div>

                <div className="h-10 sm:h-11 lg:h-11 bg-card/40 backdrop-blur-xl border border-white/10 rounded-md lg:rounded-lg flex items-center justify-between px-3 sm:px-4 flex-shrink-0">
                  <div className="flex gap-2 sm:gap-3">
                    <Button
                      variant="destructive"
                      onClick={doStop}
                      className="h-9 sm:h-11 lg:h-12 px-3 sm:px-5 lg:px-6 text-[11px] sm:text-sm lg:text-base font-bold rounded-xl shadow-[0_0_15px_rgba(220,38,38,0.3)]"
                    >
                      <StopCircle className="mr-1.5 sm:mr-2 w-4 h-4 sm:w-5 sm:h-5" />
                      STOP
                    </Button>
                    <Button
                      onClick={doSkip}
                      className="h-9 sm:h-11 lg:h-12 px-3 sm:px-5 lg:px-6 text-[11px] sm:text-sm lg:text-base bg-white hover:bg-gray-200 text-black font-bold rounded-xl"
                    >
                      <SkipForward className="mr-1.5 sm:mr-2 w-4 h-4 sm:w-5 sm:h-5" />
                      NEXT
                    </Button>
                  </div>
                  {sessionId && !disconnected && (
                    <Button
                      variant="ghost"
                      onClick={() => setIsReportOpen(true)}
                      className="h-8 sm:h-10 text-[10px] sm:text-xs lg:text-sm text-muted-foreground hover:text-destructive hover:bg-destructive/10 px-2 sm:px-3"
                    >
                      <AlertTriangle className="mr-1.5 w-3.5 h-3.5 sm:w-4 sm:h-4" />
                      Report
                    </Button>
                  )}
                </div>
              </div>

              <div className="flex-1 lg:col-span-3 flex flex-col bg-card/40 backdrop-blur-xl border border-white/10 rounded-md lg:rounded-lg overflow-hidden min-h-0">
                <div className="p-3 sm:p-4 border-b border-white/10 bg-black/20 font-medium text-white flex justify-between items-center flex-shrink-0 text-sm sm:text-base">
                  <span>Chat</span>
                  <span className="text-xs text-muted-foreground font-mono">{strangerName}</span>
                </div>

                <div ref={scrollRef} className="flex-1 overflow-y-auto p-3 sm:p-4 space-y-3 min-h-0">
                  <div className="text-center py-2.5 px-3 text-[11px] sm:text-xs font-mono text-primary bg-primary/5 rounded-lg border border-primary/20">
                    Connected to {strangerName}!
                    {interests.length > 0 && (
                      <span className="block mt-1 text-muted-foreground">
                        Your interests: {interests.map((t) => `#${t}`).join(" ")}
                      </span>
                    )}
                  </div>

                  {messages.map((msg) => (
                    <div key={msg.id} className={`flex flex-col ${msg.from === "you" ? "items-end" : "items-start"}`}>
                      <span className="text-[9px] sm:text-[10px] text-muted-foreground mb-0.5 sm:mb-1 px-1 uppercase tracking-wider font-semibold">
                        {msg.from === "you" ? "You" : strangerName}
                      </span>
                      <div
                        className={`max-w-[85%] rounded-2xl px-3 py-2 sm:px-4 sm:py-2.5 text-xs sm:text-sm ${
                          msg.from === "you"
                            ? "bg-primary text-black rounded-tr-sm shadow-[0_0_15px_rgba(0,255,255,0.2)]"
                            : "bg-white/10 text-white border border-white/5 rounded-tl-sm"
                        }`}
                      >
                        {msg.text}
                      </div>
                    </div>
                  ))}

                  {strangerTyping && !disconnected && (
                    <div className="flex items-start">
                      <div className="bg-white/5 border border-white/5 rounded-2xl rounded-tl-sm px-3.5 py-2.5 sm:px-4 sm:py-3 flex items-center gap-1.5">
                        <span className="w-1.2 h-1.2 sm:w-1.5 sm:h-1.5 rounded-full bg-muted-foreground animate-bounce" />
                        <span className="w-1.2 h-1.2 sm:w-1.5 sm:h-1.5 rounded-full bg-muted-foreground animate-bounce" style={{ animationDelay: "0.2s" }} />
                        <span className="w-1.2 h-1.2 sm:w-1.5 sm:h-1.5 rounded-full bg-muted-foreground animate-bounce" style={{ animationDelay: "0.4s" }} />
                      </div>
                    </div>
                  )}

                  {disconnected && (
                    <div className="text-center py-3 sm:py-4 space-y-2.5 sm:space-y-3">
                      <div className="inline-block px-3 py-1.5 sm:px-4 sm:py-2 bg-destructive/10 border border-destructive/20 text-destructive rounded-lg text-xs sm:text-sm font-medium">
                        Stranger has disconnected
                      </div>
                      <div className="flex gap-2 justify-center">
                        <Button size="sm" onClick={doSkip} className="h-8 sm:h-9 bg-primary hover:bg-primary/90 text-black font-bold text-xs">
                          Find Next ({autoNextCountdown}s)
                        </Button>
                        <Button size="sm" variant="outline" onClick={() => { cancelAutoNext(); doStop(); }} className="h-8 sm:h-9 border-white/20 text-white hover:bg-white/10 text-xs">
                          Stop
                        </Button>
                      </div>
                    </div>
                  )}
                </div>

                <div className="p-3 sm:p-4 bg-black/40 border-t border-white/10 flex-shrink-0">
                  <form onSubmit={handleSendMessage} className="flex gap-2">
                    <input
                      type="text"
                      maxLength={2000}
                      value={inputValue}
                      onChange={handleTyping}
                      placeholder={disconnected ? "Chat ended..." : "Type a message..."}
                      disabled={disconnected}
                      className="flex-1 bg-white/5 border border-white/10 rounded-xl px-3 py-2 sm:px-4 sm:py-3 text-white placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary transition-all disabled:opacity-50 text-xs sm:text-sm h-10 sm:h-12"
                    />
                    <Button
                      type="submit"
                      disabled={!inputValue.trim() || disconnected}
                      className="rounded-xl h-10 sm:h-12 px-4 sm:px-5 bg-primary hover:bg-primary/90 text-black font-bold disabled:opacity-50 shadow-[0_0_15px_rgba(0,255,255,0.3)] text-xs sm:text-sm"
                    >
                      SEND
                    </Button>
                  </form>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {sessionId && (
        <ReportDialog
          isOpen={isReportOpen}
          onClose={() => setIsReportOpen(false)}
          sessionId={sessionId}
        />
      )}
    </div>
  );
}
