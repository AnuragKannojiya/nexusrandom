import { useEffect } from "react";
import { SITE_URL } from "@/lib/seo";

interface PageHeadProps {
  title: string;
  description: string;
  canonicalPath: string;
  ogType?: "website" | "article";
  noIndex?: boolean;
}

function upsertMeta(attrName: "name" | "property", attrValue: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attrName}="${attrValue}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function upsertCanonical(href: string) {
  let el = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", "canonical");
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
}

/**
 * Synchronizes document title, meta description, Open Graph tags, and canonical URL
 * on client-side route transitions. Matching tags are also injected statically at build time.
 */
export function PageHead({
  title,
  description,
  canonicalPath,
  ogType = "website",
  noIndex = false,
}: PageHeadProps) {
  useEffect(() => {
    const normalizedPath = canonicalPath === "/" ? "/" : canonicalPath.replace(/\/+$/, "");
    const canonicalUrl = `${SITE_URL}${normalizedPath}`;

    document.title = title;
    upsertMeta("name", "description", description);
    upsertMeta(
      "name",
      "robots",
      noIndex
        ? "noindex, nofollow"
        : "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1",
    );
    upsertMeta("property", "og:type", ogType);
    upsertMeta("property", "og:title", title);
    upsertMeta("property", "og:description", description);
    upsertMeta("property", "og:url", canonicalUrl);
    upsertMeta("name", "twitter:title", title);
    upsertMeta("name", "twitter:description", description);
    upsertCanonical(canonicalUrl);
  }, [title, description, canonicalPath, ogType, noIndex]);

  return null;
}
