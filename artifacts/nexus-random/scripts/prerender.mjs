import fs from "node:fs";
import path from "node:path";
import { execSync } from "node:child_process";
import { pathToFileURL } from "node:url";

const APP_ROOT = path.resolve(import.meta.dirname, "..");
const DIST_PUBLIC = path.join(APP_ROOT, "dist", "public");
const DIST_SERVER = path.join(APP_ROOT, "dist", "server");
const SITE_URL = "https://nexus-random.online";

function escapeHtmlAttr(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function escapeHtmlText(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function injectMeta(template, target, renderedHtml) {
  const canonicalUrl = `${SITE_URL}${target.canonicalPath === "/" ? "/" : target.canonicalPath}`;
  const safeTitle = escapeHtmlText(target.title);
  const safeAttrTitle = escapeHtmlAttr(target.title);
  const safeDesc = escapeHtmlAttr(target.description);
  const ogType = target.ogType ?? "website";

  let html = template;

  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${safeTitle}</title>`);
  html = html.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="description" content="${safeDesc}" />`,
  );
  html = html.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
    `<link rel="canonical" href="${canonicalUrl}" />`,
  );
  html = html.replace(
    /<meta\s+property="og:type"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:type" content="${ogType}" />`,
  );
  html = html.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:title" content="${safeAttrTitle}" />`,
  );
  html = html.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:description" content="${safeDesc}" />`,
  );
  html = html.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:url" content="${canonicalUrl}" />`,
  );
  html = html.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:title" content="${safeAttrTitle}" />`,
  );
  html = html.replace(
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:description" content="${safeDesc}" />`,
  );

  if (target.jsonLd) {
    const ldTag = `    <script type="application/ld+json">${JSON.stringify(target.jsonLd)}</script>\n  </head>`;
    html = html.replace(/<\/head>/i, ldTag);
  }

  html = html.replace(
    /<div id="root"><\/div>/i,
    `<div id="root">${renderedHtml}</div>`,
  );

  return html;
}

async function main() {
  const indexHtmlPath = path.join(DIST_PUBLIC, "index.html");
  if (!fs.existsSync(indexHtmlPath)) {
    throw new Error(`Missing built index.html at ${indexHtmlPath}`);
  }

  const template = fs.readFileSync(indexHtmlPath, "utf8");

  execSync(
    "pnpm exec vite build --config vite.config.ts --ssr src/entry-server.tsx --outDir dist/server",
    { cwd: APP_ROOT, stdio: "inherit" },
  );

  const serverEntryPath = path.join(DIST_SERVER, "entry-server.js");
  const { getPrerenderTargets, renderRoute } = await import(pathToFileURL(serverEntryPath).href);
  const targets = getPrerenderTargets();

  for (const target of targets) {
    const appHtml = renderRoute(target.canonicalPath);
    const fullHtml = injectMeta(template, target, appHtml);

    const outPath =
      target.canonicalPath === "/"
        ? indexHtmlPath
        : path.join(DIST_PUBLIC, `${target.canonicalPath.replace(/^\//, "")}.html`);

    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, fullHtml, "utf8");
    console.log(`[prerender] wrote ${path.relative(DIST_PUBLIC, outPath)}`);
  }

  fs.rmSync(DIST_SERVER, { recursive: true, force: true });
}

main().catch((err) => {
  console.error("[prerender] failed:", err);
  process.exit(1);
});
