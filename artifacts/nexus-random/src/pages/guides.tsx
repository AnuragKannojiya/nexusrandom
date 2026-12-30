import { useState, useMemo } from "react";
import { Link } from "wouter";
import { BookOpen, Clock, ArrowRight, Search, Shield, Lock, MessageSquare, Wrench } from "lucide-react";
import { GUIDE_ARTICLES, type GuideArticle } from "@/lib/guides-data";
import { SiteHeader } from "@/components/site-header";
import { PageHead } from "@/components/page-head";
import { STATIC_ROUTE_META } from "@/lib/seo";

const CATEGORIES: Array<"All" | GuideArticle["category"]> = [
  "All",
  "Safety",
  "Privacy & Tech",
  "Communication",
  "Troubleshooting",
];

function CategoryIcon({ category }: { category: GuideArticle["category"] }) {
  switch (category) {
    case "Safety":
      return <Shield className="w-3.5 h-3.5 text-primary" />;
    case "Privacy & Tech":
      return <Lock className="w-3.5 h-3.5 text-accent" />;
    case "Communication":
      return <MessageSquare className="w-3.5 h-3.5 text-primary" />;
    case "Troubleshooting":
      return <Wrench className="w-3.5 h-3.5 text-accent" />;
  }
}

export default function Guides() {
  const [selectedCategory, setSelectedCategory] = useState<"All" | GuideArticle["category"]>("All");
  const [query, setQuery] = useState("");
  const meta = STATIC_ROUTE_META["/guides"];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return GUIDE_ARTICLES.filter((article) => {
      const catOk = selectedCategory === "All" || article.category === selectedCategory;
      const qOk =
        !q ||
        article.title.toLowerCase().includes(q) ||
        article.description.toLowerCase().includes(q) ||
        article.category.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [selectedCategory, query]);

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

      <main className="flex-1 relative z-10 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-10">
        <section className="space-y-4 text-center sm:text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/30 text-primary text-xs font-mono">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Editorial Resource Hub</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
            Video Chat{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
              Guides &amp; Resources
            </span>
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground max-w-3xl leading-relaxed">
            In-depth guides written by our engineering and trust-and-safety teams covering online privacy, WebRTC encryption, language learning habits, camera troubleshooting, and respectful conversation skills.
          </p>
        </section>

        <section className="flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium border transition-colors cursor-pointer ${
                  selectedCategory === category
                    ? "bg-primary text-black border-primary font-semibold"
                    : "bg-white/5 text-muted-foreground border-white/10 hover:text-white hover:border-white/25"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search guides..."
              aria-label="Search guides"
              className="w-full bg-white/5 border border-white/10 rounded-xl pl-9 pr-3 py-2 text-sm text-white placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>
        </section>

        {filtered.length === 0 ? (
          <div className="bg-card/40 border border-white/10 rounded-2xl p-10 text-center space-y-3">
            <p className="text-white font-semibold">No matching guides found</p>
            <p className="text-sm text-muted-foreground">Try clearing your search filter or selecting another category.</p>
          </div>
        ) : (
          <section aria-label="Guides list" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((article) => (
              <article
                key={article.slug}
                className="bg-card/50 backdrop-blur-xl border border-white/10 rounded-2xl p-6 flex flex-col justify-between hover:border-primary/40 transition-all"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-white font-medium">
                      <CategoryIcon category={article.category} />
                      {article.category}
                    </span>
                    <span className="inline-flex items-center gap-1 text-muted-foreground">
                      <Clock className="w-3.5 h-3.5" />
                      {article.readingTime}
                    </span>
                  </div>

                  <h2 className="text-lg sm:text-xl font-bold text-white leading-snug">
                    <Link href={`/guides/${article.slug}`} className="hover:text-primary transition-colors">
                      {article.title}
                    </Link>
                  </h2>

                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    {article.description}
                  </p>
                </div>

                <div className="pt-5 mt-5 border-t border-white/10 flex items-center justify-between text-xs">
                  <span className="text-muted-foreground">Updated {article.updatedAt}</span>
                  <Link
                    href={`/guides/${article.slug}`}
                    className="inline-flex items-center gap-1 text-primary font-semibold hover:underline underline-offset-4"
                  >
                    Read guide
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </section>
        )}
      </main>
    </div>
  );
}
