import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { KofiButton } from "@/components/KofiButton";
import villa from "@/assets/villa-interior.jpg";
import patreonBanner from "@/assets/patreon-support-banner.png.asset.json";
import subscribeStarBanner from "@/assets/subscribestar-support.png.asset.json";
import socialCover from "@/assets/tuscany-social-cover.jpg.asset.json";
import { ITCH_URL, PATREON_URL, DISCORD_URL, REDDIT_URL, TWITTER_URL } from "@/lib/links";
import { trackItchClick, trackPatreonClick, trackDiscordClick, trackRedditClick, trackTwitterClick, trackSubscribeStarClick } from "@/lib/analytics";
import { SITE_URL, alternateLinks, getDict, localizedPath, rich, useT, type Locale } from "@/i18n";

const EN_OG_DESC =
  "You play Luca, a former soldier back in a Tuscan villa after five years of exile. Childhood loves, one roof, and a family secret coming to light.";

export function storyHead(locale: Locale) {
  const t = getDict(locale).story;
  return {
    meta: [
      { title: t.title },
      { name: "description", content: t.desc },
      { property: "og:title", content: t.title },
      { property: "og:description", content: locale === "en" ? EN_OG_DESC : t.desc },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:url", content: `${SITE_URL}${localizedPath("/story", locale)}` },
      { property: "og:image", content: `${SITE_URL}${socialCover.url}` },
      { name: "twitter:image", content: `${SITE_URL}${socialCover.url}` },
    ],
    links: alternateLinks("/story", locale),
  };
}

export function StoryPage() {
  const t = useT();
  const s = t.story;
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <section className="relative pt-40 pb-20 px-6">
        <img
          src={villa}
          alt=""
          width={1024}
          height={1024}
          className="absolute inset-0 w-full h-full object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/80 to-background" />
        <div className="relative max-w-4xl mx-auto text-center">
          <p className="text-xs uppercase tracking-[0.4em] text-rose-glow/70">{s.eyebrow}</p>
          <h1 className="font-display text-5xl sm:text-7xl text-rose-glow mt-6 glow-text">{s.h1}</h1>
          <p className="mx-auto mt-6 max-w-2xl font-serif text-base leading-relaxed text-foreground/80 sm:text-lg">
            {s.intro}
          </p>
        </div>
      </section>

      <section className="px-6 pb-24">
        <article className="max-w-3xl mx-auto space-y-10 text-lg sm:text-xl font-serif leading-relaxed text-foreground/85">
          <p className="font-serif-italic text-2xl text-rose-glow text-center text-balance">"{s.quote}"</p>

          <div className="ornament-divider text-xs tracking-[0.3em] uppercase">{s.s1Title}</div>
          <p>{s.s1p1}</p>
          <p>{s.s1p2}</p>

          <div className="ornament-divider text-xs tracking-[0.3em] uppercase">{s.s2Title}</div>
          <p>{s.s2p}</p>

          <div className="ornament-divider text-xs tracking-[0.3em] uppercase">{s.s3Title}</div>
          <p>{s.s3p}</p>

          <div className="ornament-divider text-xs tracking-[0.3em] uppercase">{s.choicesTitle}</div>
          <ul className="space-y-6 not-prose">
            {s.choices.map((q, i) => (
              <li key={i} className="border-l-2 border-crimson pl-6 font-serif-italic text-rose-glow/90 text-xl">
                {rich(q, { b: (c) => <span className="font-serif-italic text-crimson">{c}</span> })}
              </li>
            ))}
          </ul>
          <div className="max-w-3xl mx-auto mt-16 text-center">
            <p className="font-serif-italic text-2xl text-rose-glow">{s.closing}</p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href={ITCH_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackItchClick(window.location.pathname)}
                className="inline-flex items-center justify-center px-8 py-4 font-display tracking-[0.2em] uppercase text-sm text-foreground bg-romance rounded-sm border border-crimson/40 shadow-[0_0_60px_oklch(0.52_0.20_18/0.35)] hover:shadow-[0_0_80px_oklch(0.52_0.20_18/0.6)] transition-all duration-500"
              >
                {t.common.playFreeBrowser}
              </a>
            </div>
          </div>
        </article>

      <section className="relative z-10 px-6 mt-12 max-w-3xl mx-auto">
        <div className="ornament-divider text-xs tracking-[0.3em] uppercase mb-4">{t.studio.patron}</div>
        <p className="mb-8 text-center font-serif text-base leading-relaxed text-foreground/80 text-balance">{rich(t.studio.patronText, { b: (c) => <span className="font-semibold text-crimson">{c}</span> })}</p>
      </section>

      {/* PATREON BANNER */}
      <section className="relative z-10 w-full flex flex-col sm:flex-row items-center justify-center gap-4 px-6 mt-3 mb-1">
        <a
          href={PATREON_URL}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackPatreonClick(window.location.pathname)}
          aria-label={t.home.patreonAlt}
          className="group block w-full min-w-0 max-w-[564px] sm:flex-1 rounded-sm transition-all duration-500 hover:scale-[1.02]"
        >
          <img
            src={patreonBanner.url}
            alt={t.home.patreonAlt}
            width={564}
            height={245}
            loading="lazy"
            decoding="async"
            className="w-full h-auto rounded-sm"
          />
        </a>
        <a
          href="https://subscribestar.art/vowsandvices"
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackSubscribeStarClick(window.location.pathname)}
          aria-label="SubscribeStar — Vows & Vices"
          className="group block w-full min-w-0 max-w-[564px] sm:flex-1 rounded-sm transition-all duration-500 hover:scale-[1.02]"
        >
          <img
            src={subscribeStarBanner.url}
            alt="SubscribeStar — Vows & Vices"
            width={564}
            height={245}
            loading="lazy"
            decoding="async"
            className="w-full h-auto rounded-sm"
          />
        </a>
      </section>

      {/* DISCORD CTA */}
      <section className="relative px-6 mt-2 mb-2">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center gap-3">
          <KofiButton />
          <a
            href={DISCORD_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackDiscordClick(window.location.pathname)}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 font-display tracking-[0.2em] uppercase text-xs sm:text-sm text-foreground bg-discord hover:bg-discord-hover rounded-sm transition-colors"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.249a18.583 18.583 0 0 0-5.487 0 13.392 13.392 0 0 0-.617-1.249.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
            </svg>
            {t.common.joinDiscord}
          </a>
          <a
            href={REDDIT_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackRedditClick(window.location.pathname)}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 font-display tracking-[0.2em] uppercase text-xs sm:text-sm text-foreground bg-reddit hover:bg-reddit-hover rounded-sm transition-colors"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0zm5.01 4.744c.688 0 1.25.561 1.25 1.249a1.25 1.25 0 0 1-2.498.056l-2.597-.547-.8 3.747c1.824.07 3.48.63 4.674 1.488.308-.309.73-.491 1.207-.491.968 0 1.754.786 1.754 1.754 0 .716-.435 1.333-1.01 1.614a3.111 3.111 0 0 1 .042.52c0 2.694-3.13 4.87-7.004 4.87-3.874 0-7.004-2.176-7.004-4.87 0-.183.015-.366.043-.534A1.748 1.748 0 0 1 4.028 12c0-.968.786-1.754 1.753-1.754.463 0 .898.196 1.207.49 1.207-.883 2.878-1.43 4.744-1.487l.885-4.182a.342.342 0 0 1 .14-.197.35.35 0 0 1 .238-.042l6.907 1.486a.75.75 0 0 0 .154-1.482l-2.614-.56a.75.75 0 0 0-.316 1.466l.521.112a1.75 1.75 0 0 1 .369 3.444zM8 14.041c-.917 0-1.69.802-1.69 1.79 0 .988.773 1.79 1.69 1.79.917 0 1.69-.802 1.69-1.79 0-.988-.773-1.79-1.69-1.79zm7.441.001c-.916 0-1.688.8-1.688 1.788 0 .988.772 1.789 1.688 1.789s1.688-.801 1.688-1.789c0-.988-.772-1.788-1.688-1.788z" />
            </svg>
            {t.home.joinReddit}
          </a>
          <a
            href={TWITTER_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackTwitterClick(window.location.pathname)}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 font-display tracking-[0.2em] uppercase text-xs sm:text-sm text-x-fg bg-x hover:bg-x-hover rounded-sm transition-colors"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
            X / Twitter
          </a>
        </div>
      </section>
      </section>

      <SiteFooter />
    </div>
  );
}
