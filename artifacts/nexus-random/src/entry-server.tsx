import { renderToString } from "react-dom/server";
import { App } from "./App";
import { STATIC_ROUTE_META, SITE_URL, type RouteMeta } from "./lib/seo";
import { GUIDE_ARTICLES } from "./lib/guides-data";

export interface PrerenderTarget extends RouteMeta {
  jsonLd?: Record<string, unknown>;
}

export function getPrerenderTargets(): PrerenderTarget[] {
  const staticTargets: PrerenderTarget[] = Object.values(STATIC_ROUTE_META);

  const guideTargets: PrerenderTarget[] = GUIDE_ARTICLES.map((article) => ({
    title: `${article.title} – NexusRandom`,
    description: article.description,
    canonicalPath: `/guides/${article.slug}`,
    ogType: "article",
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: article.title,
      description: article.description,
      datePublished: article.publishedAt,
      dateModified: article.updatedAt,
      author: {
        "@type": "Organization",
        name: article.author,
      },
      publisher: {
        "@type": "Organization",
        name: "NexusRandom",
        url: SITE_URL,
      },
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": `${SITE_URL}/guides/${article.slug}`,
      },
    },
  }));

  return [...staticTargets, ...guideTargets];
}

export function renderRoute(url: string): string {
  return renderToString(<App ssrPath={url} />);
}
