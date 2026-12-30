import { useState, useCallback } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { format } from "date-fns";
import {
  Shield, Ban as BanIcon, FileWarning, Loader2,
  LogOut, Eye, EyeOff, Trash2, Plus, RefreshCw,
  AlertTriangle, CheckCircle2, Users, MessageSquare, Mail, Inbox,
} from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";

const API_BASE = import.meta.env.VITE_API_BASE_URL ?? import.meta.env.VITE_API_URL ?? "";
const SESSION_KEY = "nexus_admin_token";

function getToken(): string | null {
  return sessionStorage.getItem(SESSION_KEY);
}

function setToken(token: string) {
  sessionStorage.setItem(SESSION_KEY, token);
}

function clearToken() {
  sessionStorage.removeItem(SESSION_KEY);
}

async function adminFetch<T>(path: string, options: RequestInit = {}): Promise<T> {
  const token = getToken();
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15000);

  try {
    const res = await fetch(`${API_BASE}/api${path}`, {
      ...options,
      credentials: "include",
      signal: controller.signal,
      headers: {
        "Content-Type": "application/json",
        Authorization: token ? `Bearer ${token}` : "",
        ...(options.headers ?? {}),
      },
    });

    if (res.status === 401) {
      clearToken();
      throw new Error("UNAUTHORIZED");
    }

    if (!res.ok) {
      const body = await res.json().catch(() => ({}));
      throw new Error(body?.error ?? `Request failed: ${res.status}`);
    }

    return res.json() as Promise<T>;
  } catch (err: any) {
    if (err.name === "AbortError") {
      throw new Error("Request timed out. The server may be starting up — please try again.");
    }
    throw err;
  } finally {
    clearTimeout(timeout);
  }
}

interface Report {
  id: number;
  sessionId: string;
  reporterIpHash: string;
  reportedIpHash?: string | null;
  reason: string;
  description: string | null;
  createdAt: string;
}

interface Ban {
  id: number;
  ipHash: string;
  reason: string;
  expiresAt: string | null;
  createdAt: string;
}

interface Stats {
  onlineUsers: number;
  activeChats: number;
  totalChatsToday: number;
}

interface ContactMessage {
  id: number;
  topic: string;
  email: string | null;
  message: string;
  ipHash: string;
  status: "new" | "reviewed" | "resolved";
  adminNote: string | null;
  createdAt: string;
  updatedAt: string;
}

function LoginScreen({ onLogin }: { onLogin: () => void }) {
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [totp, setTotp] = useState("");
  const [show2fa, setShow2fa] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!show2fa && !password.trim()) return;
    if (show2fa && !totp.trim()) return;
    setLoading(true);
    setError("");

    try {
      const res = await fetch(`${API_BASE}/api/admin/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ password, totp }),
      });

      const body = await res.json().catch(() => ({}));

      if (res.status === 400 && body.twoFactorRequired) {
        setShow2fa(true);
        toast({ title: "2FA Code Required", description: "Please enter your 2FA authentication code to continue." });
        return;
      }

      if (res.status === 401) {
        setError(body.error || "Incorrect credentials.");
        if (show2fa) {
          setTotp("");
        } else {
          setPassword("");
        }
        return;
      }
      if (res.status === 429) {
        setError("Too many attempts. Please wait 15 minutes.");
        return;
      }
      if (!res.ok) {
        setError(body.error || "Server error. Try again.");
        return;
      }

      setToken(body.token);
      toast({ title: "Access granted", description: "Welcome to the moderation console." });
      onLogin();
    } catch {
      setError("Connection failed. Make sure the server is running.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-3 sm:p-4">
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-primary/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-destructive/10 blur-[120px] rounded-full" />
      </div>

      <Card className="relative w-full max-w-md bg-black/60 border-white/10 backdrop-blur-xl shadow-2xl mx-auto">
        <CardHeader className="text-center pb-4 border-b border-white/10 px-4 sm:px-6 py-4 sm:py-5">
          <div className="flex justify-center mb-3 sm:mb-4">
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-primary/20 border border-primary/40 flex items-center justify-center">
              <Shield className="w-7 h-7 sm:w-8 sm:h-8 text-primary" />
            </div>
          </div>
          <CardTitle className="text-xl sm:text-2xl text-white">
            NEXUS<span className="text-primary">MODERATION</span>
          </CardTitle>
          <CardDescription className="text-xs sm:text-sm text-muted-foreground mt-1">
            Restricted access — admin credentials required
          </CardDescription>
        </CardHeader>

        <CardContent className="pt-5 sm:pt-6 px-4 sm:px-6">
          <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
            {!show2fa ? (
              <div className="space-y-2">
                <Label className="text-white text-sm font-medium">Admin Password</Label>
                <div className="relative">
                  <Input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter admin password"
                    autoComplete="current-password"
                    className="bg-black/50 border-white/10 text-white placeholder:text-muted-foreground pr-12 h-11 sm:h-12 text-sm focus:ring-primary focus:border-primary"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-white transition-colors"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-2">
                <Label className="text-white text-sm font-medium">Two-Factor Authentication (2FA)</Label>
                <Input
                  type="text"
                  pattern="[0-9]*"
                  inputMode="numeric"
                  maxLength={6}
                  value={totp}
                  onChange={(e) => setTotp(e.target.value.replace(/[^0-9]/g, ""))}
                  placeholder="Enter 6-digit 2FA code"
                  className="bg-black/50 border-white/10 text-white placeholder:text-muted-foreground h-11 sm:h-12 text-center text-lg tracking-widest font-mono focus:ring-primary focus:border-primary"
                  autoFocus
                />
              </div>
            )}

            {error && (
              <div className="flex items-center gap-2 bg-destructive/10 border border-destructive/30 text-destructive px-3.5 py-2.5 sm:px-4 sm:py-3 rounded-lg text-xs sm:text-sm">
                <AlertTriangle className="w-4 h-4 flex-shrink-0" />
                {error}
              </div>
            )}

            <Button
              type="submit"
              disabled={loading || (!show2fa && !password.trim()) || (show2fa && totp.length < 6)}
              className="w-full h-11 sm:h-12 bg-primary hover:bg-primary/90 text-black font-bold text-sm sm:text-base shadow-[0_0_20px_rgba(0,255,255,0.3)] disabled:opacity-50"
            >
              {loading ? (
                <><Loader2 className="w-4 h-4 sm:w-5 sm:h-5 mr-2 animate-spin" /> Verifying...</>
              ) : show2fa ? (
                <><Shield className="w-4 h-4 sm:w-5 sm:h-5 mr-2" /> Verify 2FA Code</>
              ) : (
                <><Shield className="w-4 h-4 sm:w-5 sm:h-5 mr-2" /> Access Console</>
              )}
            </Button>

            {show2fa && (
              <button
                type="button"
                onClick={() => { setShow2fa(false); setTotp(""); }}
                className="w-full text-center text-xs text-muted-foreground hover:text-white transition-colors pt-2 block"
              >
                ← Back to password login
              </button>
            )}
          </form>

          <p className="text-center text-[10px] sm:text-xs text-muted-foreground mt-5 sm:mt-6 border-t border-white/5 pt-4">
            Session expires after 24 hours. Max 5 login attempts per 15 minutes.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}

function ModerationDashboard({ onLogout }: { onLogout: () => void }) {
  const qc = useQueryClient();
  const { toast } = useToast();
  const [banDialogOpen, setBanDialogOpen] = useState(false);
  const [targetIpHash, setTargetIpHash] = useState("");
  const [banReason, setBanReason] = useState("");
  const [banExpiry, setBanExpiry] = useState("");
  const [contactDialogOpen, setContactDialogOpen] = useState(false);
  const [activeContact, setActiveContact] = useState<ContactMessage | null>(null);
  const [contactStatus, setContactStatus] = useState<"new" | "reviewed" | "resolved">("reviewed");
  const [contactAdminNote, setContactAdminNote] = useState("");
  const [contactFilter, setContactFilter] = useState<"all" | "new" | "reviewed" | "resolved">("all");

  const handleUnauth = useCallback(() => {
    clearToken();
    onLogout();
  }, [onLogout]);

  const handleLogout = async () => {
    try {
      await fetch(`${API_BASE}/api/admin/logout`, { method: "POST", credentials: "include" });
    } catch (err) {
      console.error("Logout request failed", err);
    }
    clearToken();
    onLogout();
  };

  const { data: reports, isLoading: reportsLoading, isError: reportsError, error: reportsErrorMsg, refetch: refetchReports } = useQuery<Report[]>({
    queryKey: ["admin-reports"],
    queryFn: () => adminFetch<Report[]>("/reports"),
    retry: (failureCount, err) => {
      if ((err as Error).message === "UNAUTHORIZED") { handleUnauth(); return false; }
      return failureCount < 2;
    },
    retryDelay: (attempt) => Math.min(1000 * 2 ** attempt, 5000),
    staleTime: 30_000,
  });

  const { data: bans, isLoading: bansLoading, refetch: refetchBans } = useQuery<Ban[]>({
    queryKey: ["admin-bans"],
    queryFn: () => adminFetch<Ban[]>("/bans"),
    retry: (failureCount, err) => {
      if ((err as Error).message === "UNAUTHORIZED") { handleUnauth(); return false; }
      return failureCount < 2;
    },
    retryDelay: (attempt) => Math.min(1000 * 2 ** attempt, 5000),
    staleTime: 30_000,
  });

  const { data: stats } = useQuery<Stats>({
    queryKey: ["admin-stats"],
    queryFn: () => adminFetch<Stats>("/stats"),
    refetchInterval: 10000,
    retry: false,
  });

  const { data: contacts, isLoading: contactsLoading, refetch: refetchContacts } = useQuery<ContactMessage[]>({
    queryKey: ["admin-contacts"],
    queryFn: () => adminFetch<ContactMessage[]>("/contacts"),
    retry: (failureCount, err) => {
      if ((err as Error).message === "UNAUTHORIZED") { handleUnauth(); return false; }
      return failureCount < 2;
    },
    retryDelay: (attempt) => Math.min(1000 * 2 ** attempt, 5000),
    staleTime: 30_000,
  });

  const updateContactStatus = useMutation({
    mutationFn: (data: { id: number; status: "new" | "reviewed" | "resolved"; adminNote?: string }) =>
      adminFetch<ContactMessage>(`/contacts/${data.id}/status`, {
        method: "POST",
        body: JSON.stringify({ status: data.status, adminNote: data.adminNote }),
      }),
    onSuccess: () => {
      toast({ title: "Contact updated", description: "Status and moderator note saved." });
      setContactDialogOpen(false);
      setActiveContact(null);
      refetchContacts();
    },
    onError: (err: Error) => {
      if (err.message === "UNAUTHORIZED") { handleUnauth(); return; }
      toast({ title: "Failed to update message", description: err.message, variant: "destructive" });
    },
  });

  const deleteContact = useMutation({
    mutationFn: (id: number) => adminFetch<{ success: boolean }>(`/contacts/${id}`, { method: "DELETE" }),
    onSuccess: () => {
      toast({ title: "Message deleted", description: "Contact submission removed." });
      refetchContacts();
    },
    onError: (err: Error) => {
      if (err.message === "UNAUTHORIZED") { handleUnauth(); return; }
      toast({ title: "Failed to delete message", variant: "destructive" });
    },
  });

  const openContactDialog = (contact: ContactMessage) => {
    setActiveContact(contact);
    setContactStatus(contact.status);
    setContactAdminNote(contact.adminNote ?? "");
    setContactDialogOpen(true);
  };

  const newContactsCount = contacts?.filter((c) => c.status === "new").length ?? 0;
  const filteredContacts = contacts?.filter((c) => contactFilter === "all" || c.status === contactFilter) ?? [];

  const createBan = useMutation({
    mutationFn: (data: { ipHash: string; reason: string; expiresAt?: string }) =>
      adminFetch<Ban>("/bans", {
        method: "POST",
        body: JSON.stringify(data),
      }),
    onSuccess: () => {
      toast({ title: "User banned", description: "Ban has been applied." });
      setBanDialogOpen(false);
      setBanReason("");
      setTargetIpHash("");
      setBanExpiry("");
      refetchBans();
    },
    onError: (err: Error) => {
      if (err.message === "UNAUTHORIZED") { handleUnauth(); return; }
      toast({ title: "Failed to ban user", description: err.message, variant: "destructive" });
    },
  });

  const removeBan = useMutation({
    mutationFn: (id: number) => adminFetch<{ success: boolean }>(`/bans/${id}`, { method: "DELETE" }),
    onSuccess: () => {
      toast({ title: "Ban removed", description: "User has been unbanned." });
      refetchBans();
    },
    onError: (err: Error) => {
      if (err.message === "UNAUTHORIZED") { handleUnauth(); return; }
      toast({ title: "Failed to remove ban", variant: "destructive" });
    },
  });

  const openBanDialog = (ipHash = "") => {
    setTargetIpHash(ipHash);
    setBanReason("");
    setBanExpiry("");
    setBanDialogOpen(true);
  };

  const handleBanSubmit = () => {
    if (!targetIpHash.trim()) { toast({ title: "IP Hash required", variant: "destructive" }); return; }
    if (!banReason.trim()) { toast({ title: "Reason required", variant: "destructive" }); return; }
    createBan.mutate({
      ipHash: targetIpHash.trim(),
      reason: banReason.trim(),
      ...(banExpiry ? { expiresAt: new Date(banExpiry).toISOString() } : {}),
    });
  };

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-accent to-destructive" />
      </div>

      <header className="sticky top-0 z-10 border-b border-white/10 bg-black/70 backdrop-blur-md px-4 sm:px-6 py-3 sm:py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-primary/20 border border-primary/40 flex items-center justify-center">
              <Shield className="w-4.5 h-4.5 sm:w-5 sm:h-5 text-primary" />
            </div>
            <div>
              <h1 className="text-base sm:text-lg font-bold text-white leading-tight">
                NEXUS<span className="text-primary">MODERATION</span>
              </h1>
              <p className="text-[9px] text-muted-foreground uppercase tracking-widest font-mono hidden xs:block">Admin Console</p>
            </div>
          </div>
          <div className="flex items-center gap-1.5 sm:gap-3">
            <button
              onClick={() => { refetchReports(); refetchBans(); refetchContacts(); }}
              className="w-8 h-8 flex items-center justify-center text-muted-foreground hover:text-white transition-colors"
              title="Refresh data"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleLogout}
              className="text-muted-foreground hover:text-destructive hover:bg-destructive/10 border border-white/10 px-2 sm:px-3 h-8 sm:h-9"
            >
              <LogOut className="w-4 h-4 sm:mr-1.5" />
              <span className="hidden sm:inline">Logout</span>
            </Button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 md:p-8 space-y-6 sm:space-y-8">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Card className="bg-black/40 border-white/10">
            <CardContent className="p-4 sm:p-6">
              <div className="flex items-center gap-3 sm:gap-4">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-primary/20 border border-primary/30 flex items-center justify-center flex-shrink-0">
                  <Users className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
                </div>
                <div>
                  <p className="text-2xl sm:text-3xl font-bold text-white leading-tight">{stats?.onlineUsers ?? "—"}</p>
                  <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">Online Now</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-black/40 border-white/10">
            <CardContent className="p-4 sm:p-6">
              <div className="flex items-center gap-3 sm:gap-4">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-accent/20 border border-accent/30 flex items-center justify-center flex-shrink-0">
                  <MessageSquare className="w-5 h-5 sm:w-6 sm:h-6 text-accent" />
                </div>
                <div>
                  <p className="text-2xl sm:text-3xl font-bold text-white leading-tight">{stats?.activeChats ?? "—"}</p>
                  <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">Active Chats</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-black/40 border-white/10">
            <CardContent className="p-4 sm:p-6">
              <div className="flex items-center gap-3 sm:gap-4">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-destructive/20 border border-destructive/30 flex items-center justify-center flex-shrink-0">
                  <BanIcon className="w-5 h-5 sm:w-6 sm:h-6 text-destructive" />
                </div>
                <div>
                  <p className="text-2xl sm:text-3xl font-bold text-white leading-tight">{bans?.length ?? "—"}</p>
                  <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">Active Bans</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="reports" className="w-full">
          <TabsList className="bg-black/50 border border-white/10 p-1 mb-6 w-full sm:w-auto flex">
            <TabsTrigger value="reports" className="flex-1 sm:flex-initial data-[state=active]:bg-primary data-[state=active]:text-black px-4 sm:px-6 py-2 sm:py-2.5 rounded-sm flex gap-2 font-semibold text-xs sm:text-sm">
              <FileWarning className="w-4 h-4" />
              Reports
              {reports?.length ? (
                <span className="ml-1 bg-primary/30 text-primary text-[10px] px-1.5 py-0.5 rounded-full font-mono">
                  {reports.length}
                </span>
              ) : null}
            </TabsTrigger>
            <TabsTrigger value="bans" className="flex-1 sm:flex-initial data-[state=active]:bg-destructive data-[state=active]:text-white px-4 sm:px-6 py-2 sm:py-2.5 rounded-sm flex gap-2 font-semibold text-xs sm:text-sm">
              <BanIcon className="w-4 h-4" />
              Bans
              {bans?.length ? (
                <span className="ml-1 bg-destructive/30 text-destructive text-[10px] px-1.5 py-0.5 rounded-full font-mono">
                  {bans.length}
                </span>
              ) : null}
            </TabsTrigger>
            <TabsTrigger value="contacts" className="flex-1 sm:flex-initial data-[state=active]:bg-accent data-[state=active]:text-white px-4 sm:px-6 py-2 sm:py-2.5 rounded-sm flex gap-2 font-semibold text-xs sm:text-sm">
              <Mail className="w-4 h-4" />
              Contacts
              {newContactsCount > 0 ? (
                <span className="ml-1 bg-accent/30 text-accent text-[10px] px-1.5 py-0.5 rounded-full font-mono">
                  {newContactsCount} new
                </span>
              ) : contacts?.length ? (
                <span className="ml-1 bg-white/10 text-muted-foreground text-[10px] px-1.5 py-0.5 rounded-full font-mono">
                  {contacts.length}
                </span>
              ) : null}
            </TabsTrigger>
          </TabsList>

          <TabsContent value="reports" className="space-y-4">
            <Card className="bg-card/40 border-white/10 backdrop-blur-sm overflow-hidden">
              <CardHeader className="border-b border-white/10 bg-black/20 p-4 sm:p-6">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <CardTitle className="text-white text-base sm:text-lg">User Reports</CardTitle>
                    <CardDescription className="text-xs sm:text-sm">Reports submitted by users during chat sessions.</CardDescription>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => refetchReports()}
                    className="border-white/10 text-white hover:bg-white/10 text-xs h-8 sm:h-9"
                  >
                    <RefreshCw className="w-3.5 h-3.5 mr-1.5" /> Refresh
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="p-0">
                {reportsLoading ? (
                  <div className="p-12 flex flex-col items-center justify-center gap-3">
                    <Loader2 className="animate-spin text-primary w-7 h-7" />
                    <p className="text-muted-foreground text-xs">Loading reports…</p>
                  </div>
                ) : reportsError ? (
                  <div className="p-12 text-center space-y-3">
                    <AlertTriangle className="w-10 h-10 text-amber-400/60 mx-auto" />
                    <p className="text-amber-400 text-sm font-medium">Failed to load reports</p>
                    <p className="text-muted-foreground text-xs">{(reportsErrorMsg as Error)?.message || "Unknown error"}</p>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => refetchReports()}
                      className="border-white/10 text-white hover:bg-white/10 text-xs h-8 mt-2"
                    >
                      <RefreshCw className="w-3.5 h-3.5 mr-1.5" /> Retry
                    </Button>
                  </div>
                ) : !reports?.length ? (
                  <div className="p-12 text-center">
                    <CheckCircle2 className="w-10 h-10 text-primary/40 mx-auto mb-3" />
                    <p className="text-muted-foreground text-sm">No reports yet. Clean platform!</p>
                  </div>
                ) : (
                  <div>
                    {/* Mobile list view */}
                    <div className="block md:hidden divide-y divide-white/5">
                      {reports.map((report) => (
                        <div key={report.id} className="p-4 space-y-3">
                          <div className="flex items-center justify-between">
                            <span className="font-mono text-xs text-muted-foreground">
                              {format(new Date(report.createdAt), "MMM d, HH:mm")}
                            </span>
                            <Badge
                              variant="outline"
                              className="border-amber-500/50 text-amber-400 bg-amber-500/10 uppercase tracking-wider text-[9px] px-2 py-0.5"
                            >
                              {report.reason.replace(/_/g, " ")}
                            </Badge>
                          </div>
                          
                          <div className="grid grid-cols-2 gap-4 text-xs">
                            <div>
                              <p className="text-[10px] text-muted-foreground mb-0.5 uppercase tracking-wider font-semibold">Session ID</p>
                              <p className="font-mono text-white truncate">{report.sessionId.slice(0, 16)}...</p>
                            </div>
                            <div>
                              <p className="text-[10px] text-muted-foreground mb-0.5 uppercase tracking-wider font-semibold">Reported Stranger</p>
                              <p className="font-mono text-white truncate">
                                {report.reportedIpHash ? `${report.reportedIpHash.slice(0, 12)}...` : "Unavailable"}
                              </p>
                            </div>
                          </div>

                          {report.description && (
                            <div className="bg-white/5 rounded-lg p-2.5 border border-white/5">
                              <p className="text-[10px] text-muted-foreground mb-1 uppercase tracking-wider font-semibold">Details</p>
                              <p className="text-xs sm:text-sm text-white/90 break-words">{report.description}</p>
                            </div>
                          )}

                          <div className="pt-1 flex justify-end">
                            <Button
                              variant="destructive"
                              size="sm"
                              onClick={() => openBanDialog(report.reportedIpHash || report.reporterIpHash)}
                              className="w-full bg-destructive/20 text-destructive hover:bg-destructive hover:text-white border border-destructive/30 h-9 text-xs"
                            >
                              <BanIcon className="w-3.5 h-3.5 mr-1.5" />{" "}
                              {report.reportedIpHash ? "Ban Stranger" : "Ban Hash"}
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Desktop table view */}
                    <div className="hidden md:block overflow-x-auto">
                      <Table>
                        <TableHeader className="bg-black/40">
                          <TableRow className="border-white/5 hover:bg-transparent">
                            <TableHead className="text-muted-foreground">Date</TableHead>
                            <TableHead className="text-muted-foreground">Reason</TableHead>
                            <TableHead className="text-muted-foreground">Session ID</TableHead>
                            <TableHead className="text-muted-foreground">Reported Hash</TableHead>
                            <TableHead className="text-muted-foreground">Details</TableHead>
                            <TableHead className="text-right text-muted-foreground">Action</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {reports.map((report) => (
                            <TableRow key={report.id} className="border-white/5 hover:bg-white/5">
                              <TableCell className="font-mono text-xs text-muted-foreground whitespace-nowrap">
                                {format(new Date(report.createdAt), "MMM d, HH:mm")}
                              </TableCell>
                              <TableCell>
                                <Badge
                                  variant="outline"
                                  className="border-amber-500/50 text-amber-400 bg-amber-500/10 uppercase tracking-wider text-[10px]"
                                >
                                  {report.reason.replace(/_/g, " ")}
                                </Badge>
                              </TableCell>
                              <TableCell className="font-mono text-xs text-muted-foreground">
                                {report.sessionId.slice(0, 16)}...
                              </TableCell>
                              <TableCell className="font-mono text-xs text-muted-foreground">
                                {report.reportedIpHash ? (
                                  `${report.reportedIpHash.slice(0, 12)}...`
                                ) : (
                                  <span className="italic text-muted-foreground/50">Unknown</span>
                                )}
                              </TableCell>
                              <TableCell className="max-w-[200px] truncate text-sm text-muted-foreground">
                                {report.description || <span className="italic text-muted-foreground/50">None</span>}
                              </TableCell>
                              <TableCell className="text-right">
                                <Button
                                  variant="destructive"
                                  size="sm"
                                  onClick={() => openBanDialog(report.reportedIpHash || report.reporterIpHash)}
                                  className="bg-destructive/20 text-destructive hover:bg-destructive hover:text-white border border-destructive/30 h-8 text-xs"
                                >
                                  <BanIcon className="w-3.5 h-3.5 mr-1.5" />{" "}
                                  {report.reportedIpHash ? "Ban Stranger" : "Ban"}
                                </Button>
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="bans" className="space-y-4">
            <Card className="bg-card/40 border-white/10 backdrop-blur-sm overflow-hidden">
              <CardHeader className="border-b border-white/10 bg-black/20 p-4 sm:p-6">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <CardTitle className="text-white text-base sm:text-lg">Active Bans</CardTitle>
                    <CardDescription className="text-xs sm:text-sm">Currently banned IP hashes. Remove to unban.</CardDescription>
                  </div>
                  <Button
                    onClick={() => openBanDialog("")}
                    className="bg-destructive hover:bg-destructive/90 text-white text-xs h-8 sm:h-9"
                    size="sm"
                  >
                    <Plus className="w-4 h-4 mr-1.5" /> Add Ban
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="p-0">
                {bansLoading ? (
                  <div className="p-12 flex justify-center"><Loader2 className="animate-spin text-primary w-7 h-7" /></div>
                ) : !bans?.length ? (
                  <div className="p-12 text-center">
                    <CheckCircle2 className="w-10 h-10 text-primary/40 mx-auto mb-3" />
                    <p className="text-muted-foreground text-sm">No active bans.</p>
                  </div>
                ) : (
                  <div>
                    {/* Mobile list view */}
                    <div className="block md:hidden divide-y divide-white/5">
                      {bans.map((ban) => {
                        const isExpired = ban.expiresAt && new Date(ban.expiresAt) < new Date();
                        return (
                          <div key={ban.id} className="p-4 space-y-3">
                            <div className="flex items-center justify-between">
                              <span className="font-mono text-xs text-muted-foreground">
                                {format(new Date(ban.createdAt), "MMM d, HH:mm")}
                              </span>
                              {ban.expiresAt ? (
                                <span className={`text-xs font-medium ${isExpired ? "text-muted-foreground line-through text-xs" : "text-amber-400 text-xs"}`}>
                                  Exp: {format(new Date(ban.expiresAt), "MMM d, HH:mm")}
                                </span>
                              ) : (
                                <Badge variant="outline" className="border-destructive/50 text-destructive text-[9px] uppercase px-2 py-0.5">
                                  PERMANENT
                                </Badge>
                              )}
                            </div>

                            <div>
                              <p className="text-[10px] text-muted-foreground mb-0.5 uppercase tracking-wider font-semibold">IP Hash</p>
                              <p className="font-mono text-sm text-destructive/80 truncate break-all">{ban.ipHash}</p>
                            </div>

                            <div>
                              <p className="text-[10px] text-muted-foreground mb-0.5 uppercase tracking-wider font-semibold">Reason</p>
                              <p className="text-xs sm:text-sm text-white/90">{ban.reason}</p>
                            </div>

                            <div className="pt-1 flex justify-end">
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => removeBan.mutate(ban.id)}
                                disabled={removeBan.isPending}
                                className="w-full text-muted-foreground hover:text-white hover:bg-white/10 border border-white/10 h-9 text-xs"
                              >
                                {removeBan.isPending ? (
                                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                                ) : (
                                  <><Trash2 className="w-3.5 h-3.5 mr-1.5" /> Unban User</>
                                )}
                              </Button>
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {/* Desktop table view */}
                    <div className="hidden md:block overflow-x-auto">
                      <Table>
                        <TableHeader className="bg-black/40">
                          <TableRow className="border-white/5 hover:bg-transparent">
                            <TableHead className="text-muted-foreground">Date</TableHead>
                            <TableHead className="text-muted-foreground">IP Hash</TableHead>
                            <TableHead className="text-muted-foreground">Reason</TableHead>
                            <TableHead className="text-muted-foreground">Expires</TableHead>
                            <TableHead className="text-right text-muted-foreground">Action</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {bans.map((ban) => {
                            const isExpired = ban.expiresAt && new Date(ban.expiresAt) < new Date();
                            return (
                              <TableRow key={ban.id} className="border-white/5 hover:bg-white/5">
                                <TableCell className="font-mono text-xs text-muted-foreground whitespace-nowrap">
                                  {format(new Date(ban.createdAt), "MMM d, HH:mm")}
                                </TableCell>
                                <TableCell className="font-mono text-sm text-destructive/80 max-w-[200px] truncate">
                                  {ban.ipHash}
                                </TableCell>
                                <TableCell className="text-sm text-white/80">{ban.reason}</TableCell>
                                <TableCell className="text-sm">
                                  {ban.expiresAt ? (
                                    <span className={isExpired ? "text-muted-foreground line-through" : "text-amber-400"}>
                                      {format(new Date(ban.expiresAt), "MMM d, yyyy HH:mm")}
                                    </span>
                                  ) : (
                                    <Badge variant="outline" className="border-destructive/50 text-destructive text-[10px]">
                                      PERMANENT
                                    </Badge>
                                  )}
                                </TableCell>
                                <TableCell className="text-right">
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => removeBan.mutate(ban.id)}
                                    disabled={removeBan.isPending}
                                    className="text-muted-foreground hover:text-white hover:bg-white/10 h-8 text-xs"
                                  >
                                    {removeBan.isPending ? (
                                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                                    ) : (
                                      <><Trash2 className="w-3.5 h-3.5 mr-1.5" /> Unban</>
                                    )}
                                  </Button>
                                </TableCell>
                              </TableRow>
                            );
                          })}
                        </TableBody>
                      </Table>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="contacts" className="space-y-4">
            <Card className="bg-card/40 border-white/10 backdrop-blur-sm overflow-hidden">
              <CardHeader className="border-b border-white/10 bg-black/20 p-4 sm:p-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <CardTitle className="text-white text-base sm:text-lg">Contact Form Responses</CardTitle>
                    <CardDescription className="text-xs sm:text-sm">
                      Messages, ban appeals, and bug reports submitted via /contact.
                    </CardDescription>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    {(["all", "new", "reviewed", "resolved"] as const).map((status) => (
                      <button
                        key={status}
                        type="button"
                        onClick={() => setContactFilter(status)}
                        className={`px-2.5 py-1 rounded-lg text-xs font-medium capitalize border transition-colors ${
                          contactFilter === status
                            ? "bg-primary text-black border-primary font-semibold"
                            : "bg-white/5 text-muted-foreground border-white/10 hover:text-white"
                        }`}
                      >
                        {status}
                      </button>
                    ))}
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => refetchContacts()}
                      className="border-white/10 text-white hover:bg-white/10 text-xs h-8"
                    >
                      <RefreshCw className="w-3.5 h-3.5 mr-1.5" /> Refresh
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-0">
                {contactsLoading ? (
                  <div className="p-12 flex justify-center"><Loader2 className="animate-spin text-primary w-7 h-7" /></div>
                ) : !filteredContacts.length ? (
                  <div className="p-12 text-center">
                    <Inbox className="w-10 h-10 text-primary/40 mx-auto mb-3" />
                    <p className="text-muted-foreground text-sm">
                      {contactFilter === "all" ? "No contact submissions yet." : `No "${contactFilter}" contact messages.`}
                    </p>
                  </div>
                ) : (
                  <div>
                    {/* Mobile list view */}
                    <div className="block md:hidden divide-y divide-white/5">
                      {filteredContacts.map((item) => (
                        <div key={item.id} className="p-4 space-y-3">
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-mono text-xs text-muted-foreground">
                              #{item.id} · {format(new Date(item.createdAt), "MMM d, HH:mm")}
                            </span>
                            <Badge
                              variant="outline"
                              className={
                                item.status === "new"
                                  ? "border-primary/50 text-primary bg-primary/10 uppercase text-[9px]"
                                  : item.status === "reviewed"
                                  ? "border-amber-500/50 text-amber-400 bg-amber-500/10 uppercase text-[9px]"
                                  : "border-emerald-500/50 text-emerald-400 bg-emerald-500/10 uppercase text-[9px]"
                              }
                            >
                              {item.status}
                            </Badge>
                          </div>

                          <div className="space-y-1 text-xs">
                            <p className="font-semibold text-white">{item.topic}</p>
                            <p className="text-muted-foreground font-mono">
                              {item.email || "No email provided"}
                            </p>
                          </div>

                          <div className="bg-white/5 rounded-lg p-3 border border-white/5 text-xs text-white/90 whitespace-pre-wrap break-words">
                            {item.message}
                          </div>

                          {item.adminNote && (
                            <div className="bg-primary/5 rounded-lg p-2.5 border border-primary/20 text-xs text-muted-foreground">
                              <span className="text-primary font-semibold">Note:</span> {item.adminNote}
                            </div>
                          )}

                          <div className="flex flex-wrap gap-2 pt-1">
                            <Button
                              size="sm"
                              onClick={() => openContactDialog(item)}
                              className="flex-1 bg-primary/20 text-primary hover:bg-primary hover:text-black border border-primary/30 h-8 text-xs"
                            >
                              Review / Note
                            </Button>
                            {item.email && (
                              <a
                                href={`mailto:${item.email}?subject=${encodeURIComponent(`Re: [NexusRandom] ${item.topic} (#${item.id})`)}`}
                                className="inline-flex items-center justify-center px-3 h-8 rounded-md bg-white/10 text-white hover:bg-white/20 text-xs font-medium"
                              >
                                Reply
                              </a>
                            )}
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => deleteContact.mutate(item.id)}
                              disabled={deleteContact.isPending}
                              className="text-destructive hover:bg-destructive/10 h-8 px-2.5 text-xs"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Desktop table view */}
                    <div className="hidden md:block overflow-x-auto">
                      <Table>
                        <TableHeader className="bg-black/40">
                          <TableRow className="border-white/5 hover:bg-transparent">
                            <TableHead className="text-muted-foreground">Date</TableHead>
                            <TableHead className="text-muted-foreground">Status</TableHead>
                            <TableHead className="text-muted-foreground">Topic</TableHead>
                            <TableHead className="text-muted-foreground">Email</TableHead>
                            <TableHead className="text-muted-foreground">Message</TableHead>
                            <TableHead className="text-right text-muted-foreground">Actions</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {filteredContacts.map((item) => (
                            <TableRow key={item.id} className="border-white/5 hover:bg-white/5 align-top">
                              <TableCell className="font-mono text-xs text-muted-foreground whitespace-nowrap">
                                #{item.id} · {format(new Date(item.createdAt), "MMM d, HH:mm")}
                              </TableCell>
                              <TableCell>
                                <Badge
                                  variant="outline"
                                  className={
                                    item.status === "new"
                                      ? "border-primary/50 text-primary bg-primary/10 uppercase text-[10px]"
                                      : item.status === "reviewed"
                                      ? "border-amber-500/50 text-amber-400 bg-amber-500/10 uppercase text-[10px]"
                                      : "border-emerald-500/50 text-emerald-400 bg-emerald-500/10 uppercase text-[10px]"
                                  }
                                >
                                  {item.status}
                                </Badge>
                              </TableCell>
                              <TableCell className="text-xs font-medium text-white whitespace-nowrap">
                                {item.topic}
                              </TableCell>
                              <TableCell className="font-mono text-xs text-muted-foreground max-w-[180px] truncate">
                                {item.email ? (
                                  <a
                                    href={`mailto:${item.email}?subject=${encodeURIComponent(`Re: [NexusRandom] ${item.topic} (#${item.id})`)}`}
                                    className="text-primary hover:underline"
                                  >
                                    {item.email}
                                  </a>
                                ) : (
                                  <span className="italic text-muted-foreground/50">None</span>
                                )}
                              </TableCell>
                              <TableCell className="max-w-[320px] text-xs text-white/90">
                                <p className="line-clamp-3 whitespace-pre-wrap break-words">{item.message}</p>
                                {item.adminNote && (
                                  <p className="mt-1 text-[11px] text-primary/90 truncate">
                                    Note: {item.adminNote}
                                  </p>
                                )}
                              </TableCell>
                              <TableCell className="text-right whitespace-nowrap">
                                <div className="inline-flex items-center gap-1.5">
                                  <Button
                                    size="sm"
                                    variant="outline"
                                    onClick={() => openContactDialog(item)}
                                    className="border-white/15 text-white hover:bg-white/10 h-8 text-xs"
                                  >
                                    Review
                                  </Button>
                                  <Button
                                    size="sm"
                                    variant="ghost"
                                    onClick={() => openBanDialog(item.ipHash)}
                                    title="Ban sender IP hash"
                                    className="text-amber-400 hover:bg-amber-500/10 h-8 px-2 text-xs"
                                  >
                                    <BanIcon className="w-3.5 h-3.5" />
                                  </Button>
                                  <Button
                                    size="sm"
                                    variant="ghost"
                                    onClick={() => deleteContact.mutate(item.id)}
                                    disabled={deleteContact.isPending}
                                    title="Delete message"
                                    className="text-destructive hover:bg-destructive/10 h-8 px-2 text-xs"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                  </Button>
                                </div>
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>

      <Dialog open={banDialogOpen} onOpenChange={setBanDialogOpen}>
        <DialogContent className="bg-[#0d0d0d] border-white/10 max-w-[calc(100vw-2rem)] sm:max-w-md mx-auto rounded-2xl p-4 sm:p-6">
          <DialogHeader>
            <DialogTitle className="text-destructive flex items-center gap-2 text-base sm:text-lg">
              <BanIcon className="w-4.5 h-4.5 sm:w-5 sm:h-5" /> Ban User
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <div className="space-y-2">
              <Label className="text-white text-xs sm:text-sm">IP Hash <span className="text-destructive">*</span></Label>
              <Input
                value={targetIpHash}
                onChange={(e) => setTargetIpHash(e.target.value)}
                className="bg-black/50 border-white/10 font-mono text-xs sm:text-sm text-white h-10 sm:h-11"
                placeholder="SHA-256 IP hash"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-white text-xs sm:text-sm">Reason <span className="text-destructive">*</span></Label>
              <Input
                value={banReason}
                onChange={(e) => setBanReason(e.target.value)}
                className="bg-black/50 border-white/10 text-white h-10 sm:h-11 text-xs sm:text-sm"
                placeholder="e.g. Harassment, inappropriate content"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-white text-xs sm:text-sm">
                Expires At <span className="text-muted-foreground font-normal text-xs">(leave empty for permanent)</span>
              </Label>
              <Input
                type="datetime-local"
                value={banExpiry}
                onChange={(e) => setBanExpiry(e.target.value)}
                className="bg-black/50 border-white/10 text-white h-10 sm:h-11 text-xs sm:text-sm"
              />
            </div>
          </div>
          <DialogFooter className="gap-2 mt-2 flex flex-col-reverse sm:flex-row">
            <Button
              variant="outline"
              onClick={() => setBanDialogOpen(false)}
              className="border-white/10 text-white hover:bg-white/10 text-xs sm:text-sm"
            >
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={handleBanSubmit}
              disabled={createBan.isPending}
              className="bg-destructive hover:bg-destructive/90 text-xs sm:text-sm"
            >
              {createBan.isPending ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <BanIcon className="w-4 h-4 mr-2" />}
              Confirm Ban
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={contactDialogOpen} onOpenChange={setContactDialogOpen}>
        <DialogContent className="bg-[#0d0d0d] border-white/10 max-w-[calc(100vw-2rem)] sm:max-w-lg mx-auto rounded-2xl p-4 sm:p-6">
          <DialogHeader>
            <DialogTitle className="text-white flex items-center gap-2 text-base sm:text-lg">
              <Mail className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />
              {activeContact ? `Contact #${activeContact.id} — ${activeContact.topic}` : "Review Contact"}
            </DialogTitle>
          </DialogHeader>
          {activeContact && (
            <div className="space-y-4 py-2">
              <div className="text-xs text-muted-foreground space-y-1">
                <p>
                  <strong className="text-white">From:</strong>{" "}
                  {activeContact.email ? (
                    <a
                      href={`mailto:${activeContact.email}?subject=${encodeURIComponent(`Re: [NexusRandom] ${activeContact.topic} (#${activeContact.id})`)}`}
                      className="text-primary hover:underline font-mono"
                    >
                      {activeContact.email}
                    </a>
                  ) : (
                    "No email provided"
                  )}
                </p>
                <p className="font-mono text-[11px]">IP Hash: {activeContact.ipHash.slice(0, 16)}...</p>
              </div>

              <div className="bg-white/5 border border-white/10 rounded-xl p-3.5 text-xs sm:text-sm text-white/90 whitespace-pre-wrap break-words max-h-48 overflow-y-auto">
                {activeContact.message}
              </div>

              <div className="space-y-2">
                <Label className="text-white text-xs sm:text-sm">Status</Label>
                <div className="flex gap-2">
                  {(["new", "reviewed", "resolved"] as const).map((status) => (
                    <button
                      key={status}
                      type="button"
                      onClick={() => setContactStatus(status)}
                      className={`flex-1 py-2 rounded-xl text-xs font-semibold capitalize border transition-colors ${
                        contactStatus === status
                          ? "bg-primary text-black border-primary"
                          : "bg-black/40 text-muted-foreground border-white/15 hover:text-white"
                      }`}
                    >
                      {status}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <Label className="text-white text-xs sm:text-sm">Internal Moderator Note</Label>
                <textarea
                  rows={3}
                  value={contactAdminNote}
                  onChange={(e) => setContactAdminNote(e.target.value)}
                  placeholder="Optional internal note (e.g. replied via email, appeal approved, etc.)"
                  className="w-full bg-black/50 border border-white/10 rounded-xl px-3 py-2 text-xs sm:text-sm text-white placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>
            </div>
          )}
          <DialogFooter className="gap-2 mt-2 flex flex-col-reverse sm:flex-row">
            <Button
              variant="outline"
              onClick={() => setContactDialogOpen(false)}
              className="border-white/10 text-white hover:bg-white/10 text-xs sm:text-sm"
            >
              Cancel
            </Button>
            <Button
              onClick={() => {
                if (!activeContact) return;
                updateContactStatus.mutate({
                  id: activeContact.id,
                  status: contactStatus,
                  adminNote: contactAdminNote.trim(),
                });
              }}
              disabled={updateContactStatus.isPending}
              className="bg-primary hover:bg-primary/90 text-black font-bold text-xs sm:text-sm"
            >
              {updateContactStatus.isPending && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
              Save Update
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export default function Moderation() {
  const [authed, setAuthed] = useState(() => {
    const token = getToken();
    if (!token) return false;
    return true;
  });

  if (!authed) {
    return <LoginScreen onLogin={() => setAuthed(true)} />;
  }

  return <ModerationDashboard onLogout={() => setAuthed(false)} />;
}
