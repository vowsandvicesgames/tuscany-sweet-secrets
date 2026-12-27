import { Await, Link } from "@tanstack/react-router";
import { Suspense, useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { TrailerEmbed } from "@/components/TrailerEmbed";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Embers } from "@/components/Embers";
import { HTML_LANG, LocLink, SITE_URL, alternateLinks, getDict, localizedPath, rich, useT, type Locale } from "@/i18n";
import logo from "@/assets/sweet-sin-logo.png";
import gloria from "@/assets/character-gloria-home.webp";
import cover from "@/assets/main-wallpaper-ssot-censored.webp.asset.json";
import cover800 from "@/assets/main-wallpaper-ssot-censored-800.webp.asset.json";
import cover1280 from "@/assets/main-wallpaper-ssot-censored-1280.webp.asset.json";
import socialCover from "@/assets/tuscany-social-cover.jpg.asset.json";
import emili from "@/assets/character-emily-home.webp";
import sofia from "@/assets/character-sofia-home.webp";
import patreonBanner from "@/assets/patreon-support-banner.png.asset.json";
import subscribeStarBanner from "@/assets/subscribestar-support.png.asset.json";

import { PATREON_URL, DISCORD_URL, REDDIT_URL, TWITTER_URL, ITCH_URL } from "@/lib/links";
import {
  trackRedditClick,
  trackPatreonClick,
  trackItchClick,
  trackDiscordClick,
  trackTwitterClick,
  trackSubscribeStarClick,
} from "@/lib/analytics";

import { toast } from "sonner";
import { z } from "zod";

const emailSchema = z.string().trim().email().max(255);
const coverSrcSet = `${cover800.url} 800w, ${cover1280.url} 1280w, ${cover.url} 1920w`;

const STORY_HEROINES = [
  { emoji: "💗", name: "Emily", slug: "emily" },
  { emoji: "🥊", name: "Bianca", slug: "bianca" },
  { emoji: "💃", name: "Gloria", slug: "gloria" },
  { emoji: "🌸", name: "Mia", slug: "mia" },
  { emoji: "📚", name: "Sofia", slug: "sofia" },
  { emoji: "🏡", name: "Paola", slug: "paola" },
] as const;

export type BlogPost = {
  id: string;
  slug: string;
  title: string;
  excerpt: string | null;
  cover_image_url: string | null;
  thumbnail_url: string | null;
  published_at: string | null;
};

export function homeHead(locale: Locale) {
  const t = getDict(locale).home;
  const url = `${SITE_URL}${localizedPath("/", locale)}`;
  return {
    meta: [
      { title: t.title },
      { name: "description", content: t.desc },
      { property: "og:title", content: t.title },
      { property: "og:description", content: t.desc },
      { name: "twitter:title", content: t.title },
      { name: "twitter:description", content: t.desc },
      { property: "og:image", content: `${SITE_URL}${socialCover.url}` },
      { name: "twitter:image", content: `${SITE_URL}${socialCover.url}` },
      { property: "og:url", content: url },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "keywords",
        content:
          "Sweet Sin of Tuscany, Vows and Vices, Vows & Vices Studio, games like Sweet Sin of Tuscany, visual novel, adult romance game, Sofia, Mia, Gloria, Bianca, Emily, 3D adult game, harem visual novel, play in browser, Android adult game, NSFW visual novel, games like Treasure of Nadia",
      },
    ],
    links: [
      ...alternateLinks("/", locale),
      {
        rel: "preload",
        as: "image",
        href: cover.url,
        imageSrcSet: coverSrcSet,
        imageSizes: "100vw",
        fetchPriority: "high" as const,
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "VideoGame",
          name: "Sweet Sin of Tuscany",
          applicationCategory: "Game",
          genre: ["Visual Novel", "Romance"],
          alternateName: "Sweet Sin of Tuscany by Vows and Vices",
          character: ["Sofia", "Mia", "Gloria", "Bianca", "Emily", "Luca"].map((name) => ({ "@type": "Person", name })),
          url,
          inLanguage: HTML_LANG[locale],
          contentRating: "Mature 18+",
          description:
            locale === "en"
              ? "A romantic 18+ visual novel of forbidden love, family secrets, and consequences set in the Tuscan hills."
              : t.tagline,
          publisher: {
            "@type": "Organization",
            name: "Vows & Vices Studio",
            url: `${SITE_URL}/`,
          },
        }),
      },
    ],
  };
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
    />
  );
}

function DevLogsFallback({ title }: { title: string }) {
  return (
    <section className="relative py-10 px-6" aria-busy="true">
      <div className="max-w-7xl mx-auto">
        <div className="ornament-divider mb-5 text-xs tracking-[0.4em] uppercase">{title}</div>
        <div className="grid gap-5 grid-cols-2 sm:grid-cols-3 lg:grid-cols-5" aria-hidden="true">
          {Array.from({ length: 5 }, (_, index) => (
            <div key={index} className="aspect-[4/3] rounded-sm border border-crimson/30 bg-card/50 animate-pulse" />
          ))}
        </div>
      </div>
    </section>
  );
}

export function HomePage({ postsPromise }: { postsPromise: Promise<{ posts: BlogPost[] }> }) {
  const t = useT();
  const h = t.home;

  return (
    <div className="min-h-screen bg-background text-foreground overflow-hidden">
      <SiteHeader />

      {/* HERO */}
      <section className="relative pt-[128px] sm:pt-[109px] pb-4 overflow-hidden sm:min-h-[calc(109px+56.25vw)] sm:flex sm:flex-col">
        <img
          src={cover.url}
          srcSet={coverSrcSet}
          sizes="100vw"
          alt={h.heroAlt}
          width={1920}
          height={1080}
          loading="eager"
          fetchPriority="high"
          decoding="async"
          className="w-full h-auto opacity-95 sm:absolute sm:top-[109px] sm:inset-x-0 sm:object-contain"
        />
        <div className="hidden sm:block absolute top-[109px] inset-x-0 h-[56.25vw] bg-gradient-to-t from-background via-background/30 to-transparent" />
        <div className="hidden sm:block absolute top-[109px] inset-x-0 h-[56.25vw] bg-vignette" />
        <Embers />

        <div className="relative z-10 mt-6 sm:mt-auto w-full max-w-7xl mx-auto px-6 animate-fade-up">
          <div className="text-left max-w-4xl">
            <p className="font-display tracking-[0.4em] uppercase text-xs sm:text-sm text-rose-glow/80 mb-2">
              {h.presents}
            </p>
            <h1 className="font-display text-3xl sm:text-5xl lg:text-6xl text-rose-glow glow-text text-balance">
              <span className="font-serif-italic text-crimson">Sweet Sin</span> of Tuscany
            </h1>
            <p className="mt-3 font-serif-italic text-base sm:text-xl text-rose-glow/90 text-balance">
              {h.tagline}
            </p>

            <div className="mt-4 flex flex-wrap items-center justify-start gap-2">
              <a
                href={ITCH_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackItchClick(window.location.pathname)}
                className="inline-flex items-center justify-center px-4 py-2.5 font-display tracking-[0.2em] uppercase text-xs sm:text-sm text-rose-glow border border-crimson/40 hover:border-crimson hover:bg-romance/40 transition-all duration-500 rounded-sm"
              >
                {t.common.playBrowser}
              </a>
              <LocLink
                page="/story"
                className="inline-flex items-center justify-center px-4 py-2.5 font-display tracking-[0.2em] uppercase text-xs sm:text-sm text-rose-glow border border-crimson/40 hover:border-crimson hover:bg-romance/40 transition-all duration-500 rounded-sm"
              >
                <span>{h.enterStory}</span>
                <span className="ml-3 transition-transform group-hover:translate-x-1">→</span>
              </LocLink>
              <LocLink
                page="/world"
                className="inline-flex items-center justify-center px-4 py-2.5 font-display tracking-[0.2em] uppercase text-xs sm:text-sm text-rose-glow border border-rose-glow/30 hover:border-rose-glow/70 hover:bg-rose-glow/5 transition-all duration-500 rounded-sm"
              >
                {h.exploreGame}<span className="ml-3 transition-transform group-hover:translate-x-1">→</span>
              </LocLink>
              <a
                href={PATREON_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackPatreonClick(window.location.pathname)}
                className="group relative inline-flex items-center justify-center px-4 py-2.5 font-display tracking-[0.2em] uppercase text-xs sm:text-sm text-foreground bg-romance rounded-sm shadow-[0_0_60px_oklch(0.52_0.20_18/0.35)] hover:shadow-[0_0_80px_oklch(0.52_0.20_18/0.6)] transition-all duration-500 border border-crimson/40"
              >
                {h.supportPatreon}
              </a>
            </div>

            <p className="mt-2 text-xs uppercase tracking-[0.3em] text-muted-foreground">
              {h.genreLine}
            </p>
          </div>
        </div>
      </section>

      <section className="relative z-10 px-6 pt-12 mt-3 max-w-3xl mx-auto">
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
          aria-label={h.patreonAlt}
          className="group block w-full min-w-0 max-w-[564px] sm:flex-1 rounded-sm transition-all duration-500 hover:scale-[1.02]"
        >
          <img
            src={patreonBanner.url}
            alt={h.patreonAlt}
            width={564}
            height={245}
            loading="lazy"
            fetchPriority="low"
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
            fetchPriority="low"
            decoding="async"
            className="w-full h-auto rounded-sm"
          />
        </a>
      </section>

      {/* DISCORD CTA */}
      <section className="relative px-6 mt-2 mb-2">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center gap-3">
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
            {h.joinReddit}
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

      {/* TRAILER */}
      <TrailerEmbed className="pt-10" />

      {/* DEV LOGS: streamed after the hero so this public read cannot delay first paint. */}
      <Suspense fallback={<DevLogsFallback title={h.devLogs} />}>
        <Await promise={postsPromise}>
          {({ posts }) => (
            <section className="relative py-10 px-6">
              <div className="max-w-7xl mx-auto">
                <div className="ornament-divider mb-5 text-xs tracking-[0.4em] uppercase">{h.devLogs}</div>

                <div className="grid gap-5 grid-cols-2 sm:grid-cols-3 lg:grid-cols-5">
                  {posts.slice(0, 5).map((log) => (
                    <Link
                      key={log.id}
                      to="/blog/$slug"
                      params={{ slug: log.slug }}
                      className="group relative overflow-hidden rounded-sm border border-crimson/30 bg-card hover:border-crimson transition-all duration-500"
                    >
                      <div className="aspect-[4/3] overflow-hidden">
                        <img
                          src={log.thumbnail_url ?? log.cover_image_url ?? ""}
                          alt={log.title}
                          loading="lazy"
                          fetchPriority="low"
                          decoding="async"
                          width={820}
                          height={461}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                        />
                      </div>
                      <div className="p-4 text-center">
                        <h2 className="font-display text-sm sm:text-base text-rose-glow tracking-wider">{log.title}</h2>
                      </div>
                    </Link>
                  ))}
                </div>
                <div className="mt-5 text-center">
                  <Link
                    to="/blog"
                    className="inline-flex items-center px-6 py-3 font-display tracking-[0.25em] uppercase text-xs sm:text-sm text-rose-glow border border-crimson/40 hover:border-crimson hover:bg-romance/40 transition-all duration-500 rounded-sm"
                  >
                    {h.visitBlog}<span className="ml-3">→</span>
                  </Link>
                </div>
              </div>
            </section>
          )}
        </Await>
      </Suspense>

      {/* THE STORY */}
      <section className="relative py-16 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="ornament-divider mb-5 text-xs tracking-[0.4em] uppercase">{h.theStory}</div>
          <h2 className="font-display text-4xl sm:text-6xl text-balance text-rose-glow glow-text">
            {rich(h.storyHeading, { b: (c) => <span className="font-serif-italic text-crimson">{c}</span> })}
          </h2>
          <p className="mt-4 font-serif-italic text-lg sm:text-xl text-rose-glow/90 text-balance">
            {h.lede}
          </p>
          <p className="mt-3 font-serif text-lg sm:text-xl leading-relaxed text-foreground/80 text-balance">
            {h.about}
          </p>
        </div>

        <div className="max-w-3xl mx-auto mt-7 h-px bg-gradient-to-r from-transparent via-crimson/45 to-transparent" />

        <div className="max-w-4xl mx-auto mt-[104px] text-center">
          <h2 className="ornament-divider mb-6 font-sans text-xs tracking-[0.4em] uppercase">
            <LocLink
              page="/world"
              hash="meet-the-characters"
              className="inline-flex min-w-0 items-center justify-center gap-3 hover:text-crimson transition-colors duration-500"
            >
              <span>{t.world.meet}</span>
              <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
            </LocLink>
          </h2>
          <p className="font-serif text-lg sm:text-xl leading-relaxed text-foreground/80 text-balance">
            {rich(h.luca, {
              luca: (c) => (
                <LocLink
                  page="/characters/luca"
                  className="font-display text-rose-glow hover:text-crimson transition-colors duration-500"
                >
                  {c}
                </LocLink>
              ),
              i: (c) => <span className="font-serif-italic text-muted-foreground">{c}</span>,
            })}
          </p>
        </div>

        <div className="max-w-5xl mx-auto mt-6 grid gap-x-12 gap-y-3 sm:grid-cols-2 text-left">
          {STORY_HEROINES.map((s) => (
            <LocLink
              key={s.slug}
              page={`/characters/${s.slug}`}
              className="group flex items-baseline gap-3 border-b border-crimson/20 pb-4 hover:border-crimson/60 transition-colors duration-500"
            >
              <span className="text-xl shrink-0" aria-hidden="true">
                {s.emoji}
              </span>
              <span className="font-serif text-base sm:text-lg leading-relaxed text-foreground/80">
                <span className="font-display text-rose-glow tracking-wider group-hover:text-crimson transition-colors duration-500">
                  {s.name}
                </span>
                : {h.heroines[s.slug]}
              </span>
            </LocLink>
          ))}
        </div>

        <div className="max-w-3xl mx-auto mt-[104px] text-center">
          <p className="font-serif text-lg sm:text-xl leading-relaxed text-foreground/80 text-balance">
            {h.closing}
          </p>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            <a
              href={ITCH_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackItchClick(window.location.pathname)}
              className="inline-flex items-center gap-2 px-4 py-2.5 font-display tracking-[0.2em] uppercase text-xs sm:text-sm text-rose-glow border border-crimson/40 hover:border-crimson hover:bg-romance/40 transition-all duration-500 rounded-sm"
            >
              <span aria-hidden="true">🆓</span> {h.free}
            </a>
            <a
              href={PATREON_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackPatreonClick(window.location.pathname)}
              className="inline-flex items-center gap-2 px-6 py-3 font-display tracking-[0.2em] uppercase text-xs sm:text-sm text-foreground bg-romance border border-crimson/40 hover:shadow-[0_0_60px_oklch(0.52_0.20_18/0.5)] transition-all duration-500 rounded-sm"
            >
              <span aria-hidden="true">🔥</span> {h.early}
            </a>
          </div>
        </div>
      </section>

      {/* ITCH.IO WIDGET */}
      <section
        className="relative z-10 w-full flex justify-center px-6 py-5"
        onClick={() => trackItchClick(window.location.pathname)}
      >
        <div className="w-full min-w-0 max-w-[574px] rounded-2xl border-[3px] border-neon-pink p-1 shadow-[0_0_34px_oklch(0.716_0.189_356/0.6)]">
          <ItchEmbed />
        </div>
      </section>

      {/* CHOICES */}
      <section className="relative py-12 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="ornament-divider mb-6 text-xs tracking-[0.4em] uppercase">{h.choicesTitle}</div>
          <div className="grid gap-px bg-border/40 grid-cols-1 md:grid-cols-3 rounded-sm overflow-hidden">
            {[
              { img: emili },
              { img: sofia },
              { img: gloria },
            ].map((c, i) => (
              <article
                key={i}
                className="relative group bg-card p-8 sm:p-10 aspect-[3/4] sm:aspect-auto sm:min-h-[28rem] md:min-h-[32rem] flex flex-col justify-end overflow-hidden"
              >
                <img
                  src={c.img}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  width={1024}
                  height={1024}
                  className="absolute inset-0 w-full h-full object-cover object-top opacity-65 group-hover:opacity-40 group-hover:scale-105 transition-all duration-1000"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-card/60 to-transparent" />
                <div className="relative z-10">
                  <p className="text-xs uppercase tracking-[0.3em] text-crimson mb-4">{h.chapter} {i + 1}</p>
                  <h3 className="font-display text-2xl sm:text-3xl text-rose-glow mb-4 text-balance">{h.choices[i]}</h3>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CALL */}
      <section className="relative py-16 px-6">
        <div className="absolute inset-0 bg-ember opacity-50" />
        <div className="relative max-w-3xl mx-auto text-center">
          <h2 className="font-display text-5xl sm:text-7xl text-balance glow-text">
            {rich(h.call, { b: (c) => <span className="block font-serif-italic text-crimson mt-2">{c}</span> })}
          </h2>

          <div className="mt-6 relative overflow-hidden rounded-sm border border-crimson/40 bg-card/60 p-8 sm:p-10 backdrop-blur text-center">
            <div className="absolute inset-0 bg-ember opacity-40 pointer-events-none" />
            <div className="relative">
              <p className="text-muted-foreground max-w-xl mx-auto">
                {h.callText}
              </p>

              <LocLink
                page="/studio"
                className="mt-4 inline-flex items-center px-10 py-4 font-display tracking-[0.25em] uppercase text-sm bg-romance border border-crimson/40 hover:shadow-[0_0_80px_oklch(0.52_0.20_18/0.6)] transition-all duration-500 rounded-sm"
              >
                {h.meetStudio}
              </LocLink>

              <div className="ornament-divider text-xs tracking-[0.3em] uppercase my-5">{h.joinLetters}</div>

              <h3 className="font-display text-2xl sm:text-3xl text-rose-glow glow-text">
                {h.whispers}
              </h3>
              <p className="mt-3 font-serif text-foreground/80 max-w-xl mx-auto">
                {h.subscribe}
              </p>

              <NewsletterForm />
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}

function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const t = useT().common;

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = emailSchema.safeParse(email);
    if (!parsed.success) {
      toast.error(t.emailInvalid);
      return;
    }
    setLoading(true);
    try {
      const res = await fetch("/api/public/newsletter-subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: parsed.data, source: "home_page" }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        toast.error(t.error);
        return;
      }
      if (data.alreadySubscribed) {
        toast.success(t.already);
      } else {
        window.gtag?.("event", "newsletter_signup", {
          send_to: "G-JR23CT9FXS",
          method: "website_form",
          form_location: "homepage",
        });
        toast.success(t.welcome);
      }
      setEmail("");
    } catch {
      toast.error(t.error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubscribe}
      className="mt-6 flex flex-col sm:flex-row gap-3 bg-background/40 border border-border p-3 rounded-sm max-w-xl mx-auto"
    >
      <input
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        disabled={loading}
        placeholder="your.email@villa.it"
        className="flex-1 bg-transparent px-4 py-3 outline-none placeholder:text-muted-foreground/60 font-serif text-foreground disabled:opacity-50"
      />
      <button
        type="submit"
        disabled={loading}
        className="px-6 py-3 font-display tracking-[0.2em] uppercase text-sm bg-romance border border-crimson/40 hover:shadow-[0_0_60px_oklch(0.52_0.20_18/0.5)] transition-all rounded-sm disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {loading ? t.sending : t.receive}
      </button>
    </form>
  );
}
