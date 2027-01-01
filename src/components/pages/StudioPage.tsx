import { useState } from "react";
import { toast } from "sonner";
import { z } from "zod";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import vvLogo from "@/assets/vows-vices-logo.webp";
import patreonBanner from "@/assets/patreon-support-banner.png.asset.json";
import subscribeStarBanner from "@/assets/subscribestar-support.png.asset.json";
import socialCover from "@/assets/tuscany-social-cover.jpg.asset.json";
import { PATREON_URL, DISCORD_URL, REDDIT_URL, TWITTER_URL, KOFI_URL } from "@/lib/links";
import { trackPatreonClick, trackDiscordClick, trackRedditClick, trackTwitterClick, trackSubscribeStarClick, trackKofiClick } from "@/lib/analytics";
import { SITE_URL, alternateLinks, getDict, localizedPath, rich, useT, type Locale } from "@/i18n";

export function studioHead(locale: Locale) {
  const t = getDict(locale).studio;
  return {
    meta: [
      { title: t.title },
      { name: "description", content: t.desc },
      { property: "og:title", content: t.ogTitle },
      { property: "og:description", content: t.ogDesc },
      { property: "og:url", content: `${SITE_URL}${localizedPath("/studio", locale)}` },
      { property: "og:type", content: "website" },
      { property: "og:image", content: `${SITE_URL}${socialCover.url}` },
      { name: "twitter:image", content: `${SITE_URL}${socialCover.url}` },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: alternateLinks("/studio", locale),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "Vows & Vices Studio",
          url: `${SITE_URL}/`,
          logo: `${SITE_URL}/favicon.png`,
          description:
            locale === "en"
              ? "An independent studio crafting moody, character-driven romantic 18+ visual novels."
              : t.desc,
          sameAs: [
            "https://www.patreon.com/VowsandVices",
            "https://vowsandvices.itch.io/sweet-sin-of-tuscany",
          ],
        }),
      },
    ],
  };
}

const emailSchema = z.string().trim().email().max(255);

export function StudioPage() {
  const t = useT();
  const s = t.studio;
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = emailSchema.safeParse(email);
    if (!parsed.success) {
      toast.error(t.common.emailInvalid);
      return;
    }
    setLoading(true);
    try {
      const res = await fetch("/api/public/newsletter-subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: parsed.data, source: "studio_page" }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        toast.error(t.common.error);
        return;
      }
      if (data.alreadySubscribed) {
        toast.success(t.common.already);
      } else {
        window.gtag?.("event", "newsletter_signup", {
          send_to: "G-JR23CT9FXS",
          method: "website_form",
          form_location: "studio",
        });
        toast.success(t.common.welcome);
      }
      setEmail("");
    } catch {
      toast.error(t.common.error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />

      <section className="relative pt-40 pb-20 px-6 text-center">
        <img
          src={vvLogo}
          alt="Vows & Vices"
          width={200}
          height={200}
          className="mx-auto w-44 h-44 rounded-full shadow-[0_0_80px_oklch(0.52_0.20_18/0.5)]"
        />
        <h1 className="font-display text-5xl sm:text-7xl text-rose-glow mt-10 glow-text">Vows &amp; Vices</h1>
        <p className="mt-4 text-xs uppercase tracking-[0.4em] text-muted-foreground">{s.eyebrow}</p>
      </section>

      <section className="px-6 pb-20 max-w-3xl mx-auto space-y-8 text-lg font-serif leading-relaxed text-foreground/85">
        <p className="font-serif-italic text-2xl text-rose-glow text-center text-balance">{s.quote}</p>
        <p>{s.p1}</p>
        <p>{rich(s.p2, { b: (c) => <span className="text-rose-glow">{c}</span> })}</p>
      </section>

      <section className="px-6 pb-16 max-w-3xl mx-auto">
        <div className="ornament-divider text-xs tracking-[0.3em] uppercase mb-4">{s.patron}</div>
        <p className="mb-8 text-center font-serif text-base leading-relaxed text-foreground/80 text-balance">{rich(s.patronText, { b: (c) => <span className="font-semibold text-crimson">{c}</span> })}</p>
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

      {/* KO-FI CTA */}
      <div className="relative z-10 flex justify-center px-6 mt-4 mb-4">
        <a
          href={KOFI_URL}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackKofiClick(window.location.pathname)}
          className="inline-flex items-center justify-center gap-2.5 px-6 py-3 font-display tracking-[0.2em] uppercase text-xs sm:text-sm text-primary-foreground bg-kofi hover:bg-kofi-hover rounded-sm shadow-[0_0_24px_oklch(0.52_0.20_18/0.35)] transition-all"
        >
          <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M23.881 8.948c-.773-4.085-4.859-4.593-4.859-4.593H.723c-.604 0-.679.798-.679.798s-.082 7.324-.022 11.822c.164 2.424 2.586 2.672 2.586 2.672s8.267-.023 11.966-.049c2.438-.426 2.683-2.566 2.658-3.734 4.352.24 7.422-2.831 6.649-6.916zm-11.062 3.511c-1.246 1.453-4.011 3.976-4.011 3.976s-.121.119-.31.023c-.076-.057-.108-.09-.108-.09-.443-.441-3.368-3.049-4.034-3.954-.709-.965-1.041-2.7-.091-3.71.951-1.01 3.005-1.086 4.363.407 0 0 1.565-1.782 3.468-.963 1.904.82 1.832 3.011.723 4.311zm6.173.478c-.928.116-1.682.028-1.682.028V7.284h1.77s1.971.551 1.971 2.638c0 1.913-.985 2.667-2.059 3.015z" />
          </svg>
          Support me on Ko-fi
        </a>
      </div>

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

      <section className="px-6 pb-24 max-w-3xl mx-auto">
        <div className="ornament-divider text-xs tracking-[0.3em] uppercase mb-10">{s.stayClose}</div>
        <form
          onSubmit={handleSubscribe}
          className="flex flex-col sm:flex-row gap-3 bg-card/60 border border-border p-4 rounded-sm backdrop-blur"
        >
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={loading}
            aria-label={t.common.emailLabel}
            placeholder="your.email@villa.it"
            className="flex-1 bg-transparent px-4 py-3 outline-none placeholder:text-muted-foreground/60 font-serif text-foreground disabled:opacity-50"
          />
          <button
            type="submit"
            disabled={loading}
            className="px-6 py-3 font-display tracking-[0.2em] uppercase text-sm bg-romance border border-crimson/40 hover:shadow-[0_0_60px_oklch(0.52_0.20_18/0.5)] transition-all rounded-sm disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {loading ? t.common.sending : t.common.receive}
          </button>
        </form>
        <p className="text-xs text-muted-foreground mt-3 text-center">{s.note}</p>
      </section>

      <SiteFooter />
    </div>
  );
}
