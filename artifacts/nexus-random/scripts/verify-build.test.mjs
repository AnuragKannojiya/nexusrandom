import test, { describe } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const APP_ROOT = path.resolve(import.meta.dirname, "..");
const DIST_PUBLIC = path.join(APP_ROOT, "dist", "public");

const EXPECTED_ROUTES = [
  "/",
  "/guides",
  "/about",
  "/safety",
  "/faq",
  "/contact",
  "/terms",
  "/privacy",
  "/guidelines",
  "/guides/online-video-chat-safety-guide",
  "/guides/how-webrtc-encryption-works",
  "/guides/practice-languages-through-video-chat",
  "/guides/fix-camera-mic-browser-permissions",
  "/guides/video-chat-etiquette-conversation-starters",
  "/guides/ai-content-moderation-explained",
];

function routeToHtmlPath(route) {
  if (route === "/") return path.join(DIST_PUBLIC, "index.html");
  return path.join(DIST_PUBLIC, `${route.replace(/^\//, "")}.html`);
}

describe("Frontend SSG Build, SEO, & AdSense Readiness Tests", () => {
  test("all 15 routes have non-empty prerendered HTML with valid self-referencing canonicals", () => {
    const seenTitles = new Set();

    for (const route of EXPECTED_ROUTES) {
      const htmlPath = routeToHtmlPath(route);
      assert.equal(fs.existsSync(htmlPath), true, `Missing prerendered HTML for ${route}`);

      const html = fs.readFileSync(htmlPath, "utf8");
      const titleMatch = html.match(/<title>([^<]+)<\/title>/i);
      assert.ok(titleMatch && titleMatch[1].trim().length > 10, `Missing/short <title> for ${route}`);
      assert.equal(seenTitles.has(titleMatch[1]), false, `Duplicate <title> on ${route}`);
      seenTitles.add(titleMatch[1]);

      const expectedCanonical = `https://nexus-random.online${route}`;
      assert.ok(
        html.includes(`<link rel="canonical" href="${expectedCanonical}" />`),
        `Missing or mismatched canonical tag on ${route}`,
      );

      assert.equal(
        html.includes('<meta name="rating" content="mature"'),
        false,
        `Stale mature rating meta found on ${route}`,
      );
      assert.equal(
        html.includes("Age Verification Required"),
        false,
        `Blocking age gate text should not appear in static HTML on ${route}`,
      );
      assert.equal(
        html.includes('<div id="root"></div>'),
        false,
        `Empty SPA root found on ${route}; prerendering did not inject content`,
      );
    }
  });

  test("guide articles include valid Article JSON-LD structured data", () => {
    const guideRoutes = EXPECTED_ROUTES.filter((r) => r.startsWith("/guides/"));
    for (const route of guideRoutes) {
      const html = fs.readFileSync(routeToHtmlPath(route), "utf8");
      const ldMatches = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/gi)];
      assert.ok(ldMatches.length >= 1, `Missing JSON-LD on ${route}`);

      const hasArticleSchema = ldMatches.some((m) => {
        try {
          const parsed = JSON.parse(m[1]);
          return parsed["@type"] === "Article" && typeof parsed.headline === "string";
        } catch {
          return false;
        }
      });
      assert.equal(hasArticleSchema, true, `Valid Article JSON-LD missing on ${route}`);
    }
  });

  test("ads.txt, sitemap.xml, robots.txt, and _headers exist and match production rules", () => {
    const adsTxt = fs.readFileSync(path.join(DIST_PUBLIC, "ads.txt"), "utf8").trim();
    assert.equal(adsTxt, "google.com, pub-4350548559601743, DIRECT, f08c47fec0942fa0");

    const sitemap = fs.readFileSync(path.join(DIST_PUBLIC, "sitemap.xml"), "utf8");
    for (const route of EXPECTED_ROUTES) {
      assert.ok(
        sitemap.includes(`<loc>https://nexus-random.online${route}</loc>`),
        `sitemap.xml missing ${route}`,
      );
    }

    const robots = fs.readFileSync(path.join(DIST_PUBLIC, "robots.txt"), "utf8");
    assert.ok(robots.includes("Sitemap: https://nexus-random.online/sitemap.xml"));
    assert.ok(robots.includes("Disallow: /moderation"));

    const headers = fs.readFileSync(path.join(DIST_PUBLIC, "_headers"), "utf8");
    assert.ok(headers.includes("X-Frame-Options: SAMEORIGIN"));
    assert.ok(headers.includes("X-Content-Type-Options: nosniff"));
    assert.ok(headers.includes("Strict-Transport-Security:"));
    assert.ok(headers.includes("Referrer-Policy:"));
  });
});
