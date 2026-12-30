import test, { describe, before, after } from "node:test";
import assert from "node:assert/strict";
import { createHmac } from "node:crypto";
import { createServer, type Server } from "node:http";
import type { AddressInfo } from "node:net";
import bcrypt from "bcryptjs";
import { Server as SocketIOServer } from "socket.io";

// Set required env vars BEFORE importing db/app modules
process.env.NODE_ENV = "production";
process.env.DATABASE_URL = process.env.DATABASE_URL || "postgresql://test:test@127.0.0.1:5432/test_db";
process.env.ADMIN_SECRET = "SuperStrongTestAdminPassword!2026";
process.env.SESSION_SECRET = "SuperStrongTestSessionSecret!2026";

const {
  createAdminAccessToken,
  createAdminRefreshToken,
  verifyAdminToken,
  verifyAdminPassword,
  verifyTOTP,
  requireAdmin,
} = await import("../lib/admin-auth");
const { default: app } = await import("../app");
const { setupSocketIO } = await import("../lib/matchmaking");
const { pool } = await import("@workspace/db");
const { io: rawIoClient } = await import("../../../nexus-random/node_modules/socket.io-client/build/esm/index.js");
const ioClient = rawIoClient as (url: string, opts?: Record<string, unknown>) => any;

function generateValidTotp(base32Secret: string): string {
  const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";
  const cleaned = base32Secret.toUpperCase().replace(/=+$/, "");
  let bits = 0;
  let value = 0;
  let index = 0;
  const key = Buffer.alloc(Math.ceil((cleaned.length * 5) / 8));
  for (let i = 0; i < cleaned.length; i++) {
    const v = alphabet.indexOf(cleaned[i]);
    value = (value << 5) | v;
    bits += 5;
    if (bits >= 8) {
      key[index++] = (value >>> (bits - 8)) & 255;
      bits -= 8;
    }
  }
  const counter = Math.floor(Date.now() / 1000 / 30);
  const counterBuf = Buffer.alloc(8);
  let tmp = counter;
  for (let j = 7; j >= 0; j--) {
    counterBuf[j] = tmp & 0xff;
    tmp = tmp >> 8;
  }
  const hmac = createHmac("sha1", key.subarray(0, index)).update(counterBuf).digest();
  const offset = hmac[hmac.length - 1] & 0xf;
  const code =
    ((hmac[offset] & 0x7f) << 24) |
    ((hmac[offset + 1] & 0xff) << 16) |
    ((hmac[offset + 2] & 0xff) << 8) |
    (hmac[offset + 3] & 0xff);
  return (code % 1_000_000).toString().padStart(6, "0");
}

describe("Admin Auth Unit & Security Tests", () => {
  test("access and refresh tokens are strictly segregated", () => {
    const access = createAdminAccessToken();
    const refresh = createAdminRefreshToken();

    assert.equal(verifyAdminToken(access, false)?.role, "admin");
    assert.equal(verifyAdminToken(access, true), null, "access token must not verify as refresh");

    assert.equal(verifyAdminToken(refresh, true)?.role, "admin");
    assert.equal(verifyAdminToken(refresh, false), null, "refresh token must not verify as access");
  });

  test("tampered JWT tokens are rejected", () => {
    const access = createAdminAccessToken();
    const parts = access.split(".");
    const tampered = `${parts[0]}.${parts[1]}.invalid_signature_bytes`;
    assert.equal(verifyAdminToken(tampered, false), null);
    assert.equal(verifyAdminToken("not-a-jwt", false), null);
  });

  test("verifyAdminPassword enforces exact secret match", () => {
    assert.equal(verifyAdminPassword("SuperStrongTestAdminPassword!2026"), true);
    assert.equal(verifyAdminPassword("wrong-password"), false);
    assert.equal(verifyAdminPassword(""), false);
    assert.equal(verifyAdminPassword("SuperStrongTestAdminPassword!202"), false);
  });

  test("bcrypt hash verification helper works with standard cost", () => {
    const hash = bcrypt.hashSync("MySecret123!", 10);
    assert.equal(bcrypt.compareSync("MySecret123!", hash), true);
    assert.equal(bcrypt.compareSync("MySecret123", hash), false);
  });

  test("verifyTOTP validates RFC 6238 6-digit code and rejects invalid codes", () => {
    const secret = "JBSWY3DPEHPK3PXP";
    const validCode = generateValidTotp(secret);
    assert.equal(verifyTOTP(validCode, secret), true);
    assert.equal(verifyTOTP("000000", secret), validCode === "000000");
    assert.equal(verifyTOTP("abcdef", secret), false);
  });

  test("requireAdmin rejects missing or refresh tokens and slides session on valid refresh cookie", () => {
    // 1. Missing auth -> 401
    let statusCode = 200;
    let jsonBody: unknown = null;
    let nextCalled = false;
    requireAdmin(
      { headers: {}, cookies: {} } as any,
      {
        status(code: number) { statusCode = code; return this; },
        json(body: unknown) { jsonBody = body; return this; },
        clearCookie() {},
      } as any,
      () => { nextCalled = true; },
    );
    assert.equal(statusCode, 401);
    assert.equal(nextCalled, false);
    assert.ok(jsonBody);

    // 2. Refresh token passed in Bearer header -> 401
    const refresh = createAdminRefreshToken();
    statusCode = 200;
    nextCalled = false;
    requireAdmin(
      { headers: { authorization: `Bearer ${refresh}` }, cookies: {} } as any,
      {
        status(code: number) { statusCode = code; return this; },
        json(body: unknown) { jsonBody = body; return this; },
        clearCookie() {},
      } as any,
      () => { nextCalled = true; },
    );
    assert.equal(statusCode, 401);
    assert.equal(nextCalled, false);

    // 3. Valid refresh cookie -> renews access cookie with httpOnly + sameSite=none in production
    let cookieName = "";
    let cookieOpts: any = null;
    nextCalled = false;
    requireAdmin(
      { headers: {}, cookies: { admin_refresh_token: refresh } } as any,
      {
        cookie(name: string, _val: string, opts: any) { cookieName = name; cookieOpts = opts; },
        status() { return this; },
        json() { return this; },
        clearCookie() {},
      } as any,
      () => { nextCalled = true; },
    );
    assert.equal(nextCalled, true);
    assert.equal(cookieName, "admin_access_token");
    assert.equal(cookieOpts?.httpOnly, true);
    assert.equal(cookieOpts?.secure, true);
    assert.equal(cookieOpts?.sameSite, "none");
  });
});

describe("HTTP API Security & Validation Tests", () => {
  let server: Server;
  let baseUrl: string;

  before(async () => {
    server = createServer(app);
    await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
    const port = (server.address() as AddressInfo).port;
    baseUrl = `http://127.0.0.1:${port}`;
  });

  after(async () => {
    server.closeAllConnections?.();
    await new Promise<void>((resolve) => server.close(() => resolve()));
  });

  test("healthz returns 200 with security headers and no X-Powered-By or unsafe-eval", async () => {
    const res = await fetch(`${baseUrl}/api/healthz`);
    assert.equal(res.status, 200);
    const body = await res.json();
    assert.deepEqual(body, { status: "ok" });

    assert.equal(res.headers.get("x-powered-by"), null);
    assert.equal(res.headers.get("x-content-type-options"), "nosniff");
    const csp = res.headers.get("content-security-policy") ?? "";
    assert.ok(csp.includes("default-src 'self'"));
    assert.equal(csp.includes("'unsafe-eval'"), false, "production CSP must not include unsafe-eval");
  });

  test("disallowed HTTP methods (PUT, PATCH) are blocked with 405", async () => {
    for (const method of ["PUT", "PATCH"]) {
      const res = await fetch(`${baseUrl}/api/healthz`, { method });
      assert.equal(res.status, 405, `${method} should return 405`);
    }
  });

  test("all admin endpoints reject unauthenticated requests with 401", async () => {
    const endpoints: Array<{ method: string; path: string; body?: string }> = [
      { method: "GET", path: "/api/reports" },
      { method: "GET", path: "/api/bans" },
      { method: "POST", path: "/api/bans", body: JSON.stringify({ ipHash: "abc", reason: "test" }) },
      { method: "DELETE", path: "/api/bans/1" },
      { method: "GET", path: "/api/contacts" },
      { method: "POST", path: "/api/contacts/1/status", body: JSON.stringify({ status: "reviewed" }) },
      { method: "DELETE", path: "/api/contacts/1" },
    ];

    for (const ep of endpoints) {
      const res = await fetch(`${baseUrl}${ep.path}`, {
        method: ep.method,
        headers: ep.body ? { "Content-Type": "application/json" } : undefined,
        body: ep.body,
      });
      assert.equal(res.status, 401, `${ep.method} ${ep.path} must require admin auth`);
    }
  });

  test("input validation rejects malformed contact and report payloads with 400", async () => {
    const badEmail = await fetch(`${baseUrl}/api/contacts`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ topic: "General Support", email: "not-an-email", message: "Valid message text" }),
    });
    assert.equal(badEmail.status, 400);

    const shortMsg = await fetch(`${baseUrl}/api/contacts`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ topic: "General Support", message: "hi" }),
    });
    assert.equal(shortMsg.status, 400);

    const badReport = await fetch(`${baseUrl}/api/reports`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ sessionId: "s1", reason: "invalid_reason_enum" }),
    });
    assert.equal(badReport.status, 400);
  });

  test("oversized JSON payload (>100kb) is rejected with 413", async () => {
    const huge = "x".repeat(150 * 1024);
    const res = await fetch(`${baseUrl}/api/contacts`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ topic: "Bug Report", message: huge }),
    });
    assert.equal(res.status, 413);
  });
});

describe("Socket.IO Matchmaking & Same-Browser Isolation Tests", () => {
  let server: Server;
  let ioServer: SocketIOServer;
  let wsUrl: string;

  before(async () => {
    server = createServer();
    ioServer = new SocketIOServer(server, { cors: { origin: "*" } });
    setupSocketIO(ioServer);
    await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
    const port = (server.address() as AddressInfo).port;
    wsUrl = `http://127.0.0.1:${port}`;
  });

  after(async () => {
    await new Promise<void>((resolve) => ioServer.close(() => resolve()));
    server.closeAllConnections?.();
    server.close();
    await pool.end().catch(() => {});
  });

  function connectClient(clientId: string) {
    return ioClient(wsUrl, {
      transports: ["websocket"],
      forceNew: true,
      auth: { clientId },
    });
  }

  test("two tabs with the same browser clientId never match each other", async () => {
    const sharedClientId = "browser-tab-test-id-123456";
    const tab1 = connectClient(sharedClientId);
    const tab2 = connectClient(sharedClientId);

    await Promise.all([
      new Promise<void>((resolve) => tab1.on("connect", resolve)),
      new Promise<void>((resolve) => tab2.on("connect", resolve)),
    ]);

    let matched = false;
    tab1.on("matched", () => { matched = true; });
    tab2.on("matched", () => { matched = true; });

    tab1.emit("joinQueue", { interests: ["music"] });
    tab2.emit("joinQueue", { interests: ["music"] });

    await new Promise((r) => setTimeout(r, 350));
    assert.equal(matched, false, "tabs sharing browser clientId must not be paired");

    tab1.disconnect();
    tab2.disconnect();
  });

  test("two users with distinct clientIds match, relay chat/WebRTC, and enforce skip rate limit", async () => {
    const userA = connectClient("distinct-browser-aaa-111111");
    const userB = connectClient("distinct-browser-bbb-222222");

    await Promise.all([
      new Promise<void>((resolve) => userA.on("connect", resolve)),
      new Promise<void>((resolve) => userB.on("connect", resolve)),
    ]);

    const matchPromise = Promise.all([
      new Promise<any>((resolve) => userA.once("matched", resolve)),
      new Promise<any>((resolve) => userB.once("matched", resolve)),
    ]);

    userA.emit("joinQueue", { interests: ["gaming"] });
    userB.emit("joinQueue", { interests: ["gaming"] });

    const [matchA, matchB] = await matchPromise;
    assert.equal(matchA.sessionId, matchB.sessionId);
    assert.notEqual(matchA.startWebRTC, matchB.startWebRTC);

    const msgReceived = new Promise<any>((resolve) => userB.once("chatMessage", resolve));
    userA.emit("chatMessage", { text: "hello stranger" });
    const msg = await msgReceived;
    assert.equal(msg.text, "hello stranger");
    assert.equal(msg.from, "stranger");

    const offerReceived = new Promise<any>((resolve) => userB.once("webrtcOffer", resolve));
    userA.emit("webrtcOffer", { offer: { type: "offer", sdp: "v=0" } });
    const offerPayload = await offerReceived;
    assert.equal(offerPayload.offer.type, "offer");

    // Rapid skipping >5 times should trigger skipRateLimited
    const rateLimitedPromise = new Promise<any>((resolve) => userA.once("skipRateLimited", resolve));
    for (let i = 0; i < 6; i++) {
      userA.emit("skip", { interests: ["gaming"] });
    }
    const rl = await rateLimitedPromise;
    assert.equal(rl.waitMs, 5000);

    userA.disconnect();
    userB.disconnect();
  });
});
