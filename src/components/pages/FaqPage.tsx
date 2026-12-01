import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { ITCH_URL, PATREON_URL, DISCORD_URL } from "@/lib/links";
import { trackItchClick, trackPatreonClick, trackDiscordClick } from "@/lib/analytics";
import socialCover from "@/assets/tuscany-social-cover.jpg.asset.json";
import { LocLink, SITE_URL, alternateLinks, getDict, localizedPath, rich, useT, type Locale } from "@/i18n";

const EN_OG_TITLE = "Sweet Sin of Tuscany FAQ — Free 18+ Visual Novel";
const EN_OG_DESC =
  "Is Sweet Sin of Tuscany free? Which platforms does it run on? What does it contain? Answers to the most common questions about our 18+ visual novel.";

export function faqHead(locale: Locale) {
  const t = getDict(locale).faq;
  return {
    meta: [
      { title: t.title },
      { name: "description", content: t.desc },
      { property: "og:title", content: locale === "en" ? EN_OG_TITLE : t.title },
      { property: "og:description", content: locale === "en" ? EN_OG_DESC : t.desc },
      { property: "og:url", content: `${SITE_URL}${localizedPath("/faq", locale)}` },
      { property: "og:type", content: "website" },
      { property: "og:image", content: `${SITE_URL}${socialCover.url}` },
      { name: "twitter:image", content: `${SITE_URL}${socialCover.url}` },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: alternateLinks("/faq", locale),
  };
}

const LINK = "text-crimson underline hover:text-rose-glow transition-colors";

function external(href: string, onClick: () => void) {
  return (c: string): ReactNode => (
    <a href={href} target="_blank" rel="noopener noreferrer" onClick={onClick} className={LINK}>
      {c}
    </a>
  );
}

const TAGS: Record<string, (c: string) => ReactNode> = {
  story: (c) => (
    <LocLink page="/story" className={LINK}>
      {c}
    </LocLink>
  ),
  games: (c) => (
    <LocLink page="/world" className={LINK}>
      {c}
    </LocLink>
  ),
  blog: (c) => (
    <Link to="/blog" className={LINK}>
      {c}
    </Link>
  ),
  studio: (c) => (
    <LocLink page="/studio" className={LINK}>
      {c}
    </LocLink>
  ),
  itch: external(ITCH_URL, () => trackItchClick(window.location.pathname)),
  patreon: external(PATREON_URL, () => trackPatreonClick(window.location.pathname)),
  discord: external(DISCORD_URL, () => trackDiscordClick(window.location.pathname)),
};

export function FaqPage() {
  const t = useT();
  const f = t.faq;
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />

      {/* INTRO */}
      <section className="relative pt-40 pb-16 px-6 text-center">
        <h1 className="font-display text-4xl sm:text-6xl text-rose-glow glow-text text-balance">{f.h1}</h1>
        <p className="mt-6 max-w-2xl mx-auto font-serif-italic text-rose-glow/80 text-lg">{f.intro}</p>
        <div className="mt-8 flex justify-center">
          <a
            href={ITCH_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackItchClick(window.location.pathname)}
            className="inline-flex items-center justify-center px-8 py-3 font-display tracking-[0.2em] uppercase text-xs sm:text-sm text-foreground bg-romance rounded-sm shadow-[0_0_60px_oklch(0.52_0.20_18/0.35)] hover:shadow-[0_0_80px_oklch(0.52_0.20_18/0.6)] transition-all duration-500 border border-crimson/40"
          >
            {t.common.playBrowser}
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-6 pb-24 max-w-3xl mx-auto">
        <div className="flex flex-col gap-4">
          {f.items.map((item) => (
            <details
              key={item.q}
              className="group rounded-sm border border-border/60 bg-card/40 open:border-crimson/40 transition-colors"
            >
              <summary className="cursor-pointer list-none flex items-center justify-between gap-4 p-5 sm:p-6 font-display tracking-[0.1em] uppercase text-sm sm:text-base text-rose-glow hover:text-rose-glow/80 transition-colors [&::-webkit-details-marker]:hidden">
                {item.q}
                <span className="shrink-0 text-crimson transition-transform duration-300 group-open:rotate-45 text-xl leading-none">
                  +
                </span>
              </summary>
              <div className="px-5 sm:px-6 pb-6 font-serif text-foreground/85 text-base sm:text-lg leading-relaxed">
                {rich(item.a, TAGS)}
              </div>
            </details>
          ))}
        </div>

        <p className="mt-12 text-center text-sm uppercase tracking-[0.3em] text-muted-foreground">{f.outro}</p>
      </section>

      <SiteFooter />
    </div>
  );
}
