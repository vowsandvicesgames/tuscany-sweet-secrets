import { useEffect, useRef, useState } from "react";
import { HTML_LANG, LocLink, SITE_URL, alternateLinks, getDict, localizedPath, rich, useT, type Locale } from "@/i18n";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { KofiButton } from "@/components/KofiButton";
import { ITCH_URL, PATREON_URL, DISCORD_URL, REDDIT_URL, TWITTER_URL } from "@/lib/links";
import { trackPatreonClick, trackItchClick, trackDiscordClick, trackRedditClick, trackTwitterClick, trackSubscribeStarClick } from "@/lib/analytics";
import sweetSinLogo from "@/assets/sweet-sin-logo.png";
import coverBeach from "@/assets/cover-beach-1.webp";
import tuscanHills from "@/assets/a08.webp";
import villa from "@/assets/g09.webp";
import sofiaSwing from "@/assets/cover-no1-big-moon.webp";
import { characterSlugs, characters } from "@/lib/characters";
import patreonBanner from "@/assets/patreon-support-banner.png.asset.json";
import subscribeStarBanner from "@/assets/subscribestar-support.png.asset.json";
import socialCover from "@/assets/tuscany-social-cover.jpg.asset.json";

export function worldHead(locale: Locale) {
  const t = getDict(locale).world;
  const url = `${SITE_URL}${localizedPath("/world", locale)}`;
  return {
    meta: [
      { title: t.title },
      { name: "description", content: t.desc },
      { property: "og:title", content: t.title },
      { property: "og:description", content: t.desc },
      { property: "og:url", content: url },
      { property: "og:type", content: "website" },
      { property: "og:image", content: `${SITE_URL}${socialCover.url}` },
      { name: "twitter:image", content: `${SITE_URL}${socialCover.url}` },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: t.title },
      { name: "twitter:description", content: t.desc },
    ],
    links: alternateLinks("/world", locale),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "VideoGame",
          name: "Sweet Sin of Tuscany",
          url,
          inLanguage: HTML_LANG[locale],
          sameAs: ["https://vowsandvices.itch.io/sweet-sin-of-tuscany"],
          genre: ["Visual novel", "Romance"],
          contentRating: "Mature 18+",
          gamePlatform: ["PC", "Mac", "Web browser", "Android"],
          isAccessibleForFree: true,
          publisher: { "@type": "Organization", name: "Vows & Vices Studio", url: SITE_URL },
          description: t.desc,
          character: ["Sofia", "Emily", "Gloria", "Mia", "Bianca", "Paola", "Luca"].map((name) => ({
            "@type": "Person",
            name,
            url: `${SITE_URL}/characters/${name.toLowerCase()}`,
          })),
        }),
      },
    ],
  };
}

const screenshotImages = [villa, sofiaSwing, tuscanHills, coverBeach];

type Character = (typeof characters)[number];

function CharacterCard({ character: c, story }: { character: Character; story?: string }) {
  const [open, setOpen] = useState(false);
  const description = story ?? c.description;
  const hasDescription = Boolean(description);
  return (
    <figure
      onClick={() => hasDescription && setOpen((v) => !v)}
      className={`relative aspect-[3/5] overflow-hidden rounded-sm border border-border/60 bg-card group ${
        hasDescription ? "cursor-pointer" : ""
      }`}
    >
      <img
        src={c.img}
        alt={c.alt}
        loading="lazy"
        className={`w-full h-full object-contain object-top opacity-90 transition-all duration-500 group-hover:opacity-0 ${
          open ? "opacity-0" : ""
        }`}
      />
      {hasDescription && (
        <div
          className={`absolute inset-0 overflow-y-auto transition-opacity duration-500 bg-ink/95 p-5 text-base sm:text-lg leading-relaxed text-rose-glow/90 font-serif-italic whitespace-pre-line group-hover:opacity-100 ${
            open ? "opacity-100" : "opacity-0"
          }`}
        >
          {description}
        </div>
      )}
      <figcaption
        className={`absolute bottom-0 inset-x-0 p-3 text-xs uppercase tracking-[0.3em] text-rose-glow/90 bg-gradient-to-t from-ink/95 to-transparent text-center pointer-events-none transition-opacity duration-500 group-hover:opacity-0 ${
          open ? "opacity-0" : ""
        }`}
      >
        {c.name}
      </figcaption>
    </figure>
  );
}

const ITCH_EMBED_SRC =
  "https://itch.io/embed/4640956?border_width=0&bg_color=330308&fg_color=F4B0AF&link_color=C1133A&border_color=330308";

function ItchEmbed() {
  const ref = useRef<HTMLIFrameElement>(null);
  const [src, setSrc] = useState<string | undefined>();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setSrc(ITCH_EMBED_SRC);
        observer.disconnect();
      },
      { rootMargin: "200px 0px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

    return (
      <iframe
        ref={ref}
        frameBorder="0"
        className="block w-full rounded-xl"
        loading="lazy"
        src={src}
        width="560"
        height="175"
        title="Sweet Sin of Tuscany on itch.io"
      />
  );
}


export function GamesPage({ stories }: { stories?: Record<string, string> }) {
  const t = useT();
  const w = t.world;
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />

      {/* INTRO */}
      <section className="relative pt-40 pb-16 px-6 text-center">
        <h1 className="font-display text-4xl sm:text-6xl text-rose-glow glow-text text-balance">
          {w.h1}
        </h1>
        <p className="mt-6 max-w-2xl mx-auto font-serif-italic text-rose-glow/80 text-lg">
          {w.intro}
        </p>
        <div className="mt-8 flex justify-center">
          <a
            href={ITCH_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-8 py-3 font-display tracking-[0.2em] uppercase text-xs sm:text-sm text-foreground bg-romance rounded-sm shadow-[0_0_60px_oklch(0.52_0.20_18/0.35)] hover:shadow-[0_0_80px_oklch(0.52_0.20_18/0.6)] transition-all duration-500 border border-crimson/40"
            onClick={() => trackItchClick(window.location.pathname)}
          >
            
            {t.common.playFreeBrowser}
          </a>
        </div>
        <div className="mt-6 flex justify-center">
          <div className="w-full min-w-0 max-w-[574px] rounded-2xl border-[3px] border-neon-pink p-1 shadow-[0_0_34px_oklch(0.716_0.189_356/0.6)]">
            <ItchEmbed />
          </div>
        </div>
      </section>

      {/* SWEET SIN OF TUSCANY */}
      <section className="px-6 pb-24 max-w-6xl mx-auto">
        <article className="relative rounded-sm border border-border/60 bg-card/40 overflow-hidden">
          <div className="grid lg:grid-cols-[1fr_1.2fr] gap-0">
            {/* Logo / Cover */}
            <div className="relative aspect-square lg:aspect-auto bg-ink flex items-center justify-center p-10 border-b lg:border-b-0 lg:border-r border-border/60">
              <img
                src={sweetSinLogo}
                alt="sweet sin of tuscany logo"
                aria-hidden="true"
                className="absolute inset-0 w-full h-full object-cover opacity-80"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-background/40 via-transparent to-background/60" />
            </div>

            {/* Info */}
            <div className="p-8 sm:p-12 flex flex-col justify-center">
              <p className="text-xs uppercase tracking-[0.3em] text-crimson mb-3">{w.featured}</p>
              <h2 className="font-display text-4xl sm:text-5xl text-rose-glow mb-5">
                <span className="font-serif-italic text-crimson">Sweet Sin</span> of Tuscany
              </h2>
              <p className="font-serif-italic text-rose-glow/85 text-lg mb-5">
                {w.tagline}
              </p>
              <p className="text-foreground/75 leading-relaxed mb-8">
                {w.blurb}
              </p>

              <div className="flex flex-wrap gap-3">
                <LocLink
                  page="/story"
                  className="inline-flex items-center px-6 py-3 font-display tracking-[0.2em] uppercase text-xs bg-romance border border-crimson/40 rounded-sm hover:shadow-[0_0_60px_oklch(0.52_0.20_18/0.5)] transition-all"
                >
                  {w.readStory}
                </LocLink>
                <span className="inline-flex items-center px-4 py-3 font-display tracking-[0.2em] uppercase text-xs text-muted-foreground border border-border/60 rounded-sm">
                  {w.mature}
                </span>
              </div>
            </div>
          </div>
        </article>

        {/* CHARACTERS */}
        <div id="meet-the-characters" className="mt-16 scroll-mt-40">
          <div className="ornament-divider mb-3 text-xs tracking-[0.4em] uppercase">{w.meet}</div>
          <p className="text-center text-sm text-muted-foreground mb-8 font-serif-italic">
            {w.meetNote}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {characters.map((c) => (
              <CharacterCard key={c.name} character={c} story={stories?.[c.slug]} />
            ))}
          </div>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {characters
              .filter((c) => characterSlugs.includes(c.slug))
              .map((c) => (
                <LocLink
                  key={c.slug}
                  page={`/characters/${c.slug}`}
                  className="px-5 py-2 text-xs sm:text-sm uppercase tracking-[0.2em] text-rose-glow border border-crimson/40 hover:border-crimson rounded-sm"
                >
                  {w.storyOf.replace("{name}", c.name)}
                </LocLink>
              ))}
          </div>
        </div>

      <section className="relative z-10 px-6 mt-16 max-w-3xl mx-auto">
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

        {/* SCREENSHOTS */}
        <div className="mt-16">
          <div className="ornament-divider mb-8 text-xs tracking-[0.4em] uppercase">{w.screenshots}</div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {screenshotImages.map((img, i) => (
              <figure
                key={i}
                className="relative aspect-[4/3] overflow-hidden rounded-sm border border-border/60 bg-card group"
              >
                <img
                  src={img}
                  alt={w.captions[i]}
                  loading="lazy"
                  className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                />
                <figcaption className="absolute bottom-0 inset-x-0 p-3 text-xs uppercase tracking-[0.2em] text-rose-glow/90 bg-gradient-to-t from-ink/90 to-transparent">
                  {w.captions[i]}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>

        {/* MORE COMING */}
        <div className="mt-20 text-center border-t border-border/40 pt-16">
          <p className="text-xs uppercase tracking-[0.4em] text-rose-glow/60 mb-4">{w.moreEyebrow}</p>
          <h3 className="font-display text-3xl sm:text-4xl text-rose-glow/90">
            {w.moreHeading}
          </h3>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
            {w.moreText}
          </p>
          <p className="mt-6 font-serif-italic text-rose-glow/85 text-lg max-w-2xl mx-auto">
            {w.patreonText}
          </p>

          <div className="mt-8 flex justify-center">
            <a
              href={PATREON_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackPatreonClick(window.location.pathname)}
              className="inline-flex items-center px-6 py-3 font-display tracking-[0.2em] uppercase text-xs bg-romance border border-crimson/40 rounded-sm hover:shadow-[0_0_60px_oklch(0.52_0.20_18/0.5)] transition-all"
            >
              {w.joinPatreon}
            </a>
          </div>

          <p className="mt-6 text-sm text-muted-foreground max-w-xl mx-auto">
            {w.love}
          </p>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
