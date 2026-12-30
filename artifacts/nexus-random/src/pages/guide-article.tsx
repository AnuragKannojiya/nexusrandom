import { Link, useRoute } from "wouter";
import { ArrowLeft, Calendar, Clock, User, CheckCircle2, ArrowRight, BookOpen } from "lucide-react";
import { GUIDE_ARTICLES, getGuideBySlug } from "@/lib/guides-data";
import { SiteHeader } from "@/components/site-header";
import { PageHead } from "@/components/page-head";
import NotFound from "@/pages/not-found";

export default function GuideArticlePage() {
  const [, params] = useRoute("/guides/:slug");
  const article = params?.slug ? getGuideBySlug(params.slug) : undefined;

  if (!article) {
    return <NotFound />;
  }

  const related = GUIDE_ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 3);

  return (
    <div className="min-h-[100dvh] flex flex-col relative overflow-hidden bg-background text-foreground">
      <PageHead
        title={`${article.title} – NexusRandom`}
        description={article.description}
        canonicalPath={`/guides/${article.slug}`}
        ogType="article"
      />

      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-primary/15 blur-[120px] rounded-full mix-blend-screen" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-accent/15 blur-[120px] rounded-full mix-blend-screen" />
      </div>

      <SiteHeader />

      <main className="flex-1 relative z-10 max-w-4xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="mb-6 flex items-center gap-2 text-xs sm:text-sm text-muted-foreground">
          <Link href="/guides" className="inline-flex items-center gap-1.5 hover:text-primary transition-colors">
            <ArrowLeft className="w-4 h-4" />
            All Guides
          </Link>
          <span>/</span>
          <span className="text-primary font-medium">{article.category}</span>
        </div>

        <article className="space-y-8">
          <header className="space-y-4 border-b border-white/10 pb-6">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 border border-primary/30 text-primary text-xs font-mono">
              <BookOpen className="w-3.5 h-3.5" />
              {article.category}
            </span>

            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight">
              {article.title}
            </h1>

            <p className="text-base text-muted-foreground leading-relaxed">
              {article.description}
            </p>

            <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground pt-1">
              <span className="inline-flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-primary" />
                {article.author}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-primary" />
                Updated {article.updatedAt}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-primary" />
                {article.readingTime}
              </span>
            </div>
          </header>

          <section
            aria-label="Key Takeaways"
            className="bg-primary/5 border border-primary/25 rounded-2xl p-5 sm:p-6 space-y-3"
          >
            <h2 className="text-base sm:text-lg font-bold text-white">Key Takeaways</h2>
            <ul className="space-y-2">
              {article.keyTakeaways.map((point, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm text-muted-foreground leading-relaxed">
                  <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </section>

          <div className="space-y-8">
            {article.sections.map((section) => (
              <section key={section.heading} className="space-y-3.5">
                <h2 className="text-xl sm:text-2xl font-bold text-white">{section.heading}</h2>
                {section.paragraphs.map((p, i) => (
                  <p key={i} className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                    {p}
                  </p>
                ))}
                {section.bullets && section.bullets.length > 0 && (
                  <ul className="space-y-2 pl-1 pt-1">
                    {section.bullets.map((bullet, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-sm text-muted-foreground bg-white/5 border border-white/10 rounded-xl px-4 py-2.5"
                      >
                        <span className="text-primary font-bold">•</span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          <section className="bg-card/50 border border-white/10 rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <h2 className="text-lg font-bold text-white">Ready to try a live session?</h2>
              <p className="text-xs sm:text-sm text-muted-foreground">
                Review our{" "}
                <Link href="/safety" className="text-primary hover:underline">
                  Safety Centre
                </Link>{" "}
                or start a moderated peer-to-peer chat directly in your browser.
              </p>
            </div>
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary text-black text-sm font-bold hover:bg-primary/90 transition-colors shrink-0"
            >
              Open Chat
              <ArrowRight className="w-4 h-4" />
            </Link>
          </section>

          <section aria-label="Related guides" className="pt-4 space-y-4">
            <h2 className="text-xl font-bold text-white">More Guides</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={`/guides/${item.slug}`}
                  className="bg-white/5 border border-white/10 rounded-xl p-4 hover:border-primary/40 transition-colors flex flex-col justify-between gap-3"
                >
                  <div className="space-y-1.5">
                    <span className="text-[11px] font-mono text-primary">{item.category}</span>
                    <h3 className="text-sm font-semibold text-white leading-snug">{item.title}</h3>
                  </div>
                  <span className="text-xs text-muted-foreground">{item.readingTime} →</span>
                </Link>
              ))}
            </div>
          </section>
        </article>
      </main>
    </div>
  );
}
