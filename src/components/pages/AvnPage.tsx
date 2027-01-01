import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { KofiButton } from "@/components/KofiButton";
import { ITCH_URL, PATREON_URL, DISCORD_URL, REDDIT_URL, TWITTER_URL } from "@/lib/links";
import { trackItchClick, trackPatreonClick, trackDiscordClick, trackRedditClick, trackTwitterClick, trackSubscribeStarClick } from "@/lib/analytics";
import cover from "@/assets/tuscany-cast-street.webp.asset.json";
import patreonBanner from "@/assets/patreon-support-banner.png.asset.json";
import subscribeStarBanner from "@/assets/subscribestar-support.png.asset.json";
import socialCover from "@/assets/tuscany-social-cover.jpg.asset.json";
import emily from "@/assets/character-emily-home.webp";
import sofia from "@/assets/character-sofia-home.webp";
import gloria from "@/assets/character-gloria-home.webp";
import shot1 from "@/assets/cover-no1-big-moon.webp";
import shot2 from "@/assets/cover-sofia-swing.webp";
import shot3 from "@/assets/cover-beach-1.webp";
import { LocLink, SITE_URL, alternateLinks, getDict, localizedPath, rich, useT, type Locale } from "@/i18n";

export function avnHead(locale: Locale) {
  const t = getDict(locale).avn;
  return {
    meta: [
      { title: t.title },
      { name: "description", content: t.desc },
      { property: "og:title", content: t.title },
      { property: "og:description", content: t.desc },
      { property: "og:url", content: `${SITE_URL}${localizedPath("/adult-visual-novels", locale)}` },
      { property: "og:type", content: "website" },
      { property: "og:image", content: `${SITE_URL}${socialCover.url}` },
      { name: "twitter:image", content: `${SITE_URL}${socialCover.url}` },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: alternateLinks("/adult-visual-novels", locale),
  };
}

const chars = [
  { n: "Emily", img: emily },
  { n: "Sofia", img: sofia },
  { n: "Gloria", img: gloria },
];

const LINK = "text-crimson underline";

function PlayButton({ label }: { label: string }) {
  return (
    <a
      href={ITCH_URL}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackItchClick(window.location.pathname)}
      className="inline-flex items-center justify-center px-8 py-4 font-display tracking-[0.2em] uppercase text-sm text-foreground bg-romance rounded-sm border border-crimson/40 shadow-[0_0_60px_oklch(0.52_0.20_18/0.35)] hover:shadow-[0_0_80px_oklch(0.52_0.20_18/0.6)] transition-all duration-500"
    >
      {label}
    </a>
  );
}

export function AvnPage() {
  const t = useT();
  const a = t.avn;
  return (
    <div className="min-h-screen bg-background text-foreground overflow-hidden">
      <SiteHeader />

      <section className="relative pt-[125px] sm:pt-[117px] pb-16 text-center">
        <img src={cover.url} alt="Sweet Sin of Tuscany — Luca & the cast in Tuscany" loading="eager" fetchPriority="high" decoding="async" width={1920} height={1080} className="w-full max-w-5xl mx-auto h-auto rounded-[6px] border-2 border-crimson shadow-[0_0_18px_var(--crimson)] opacity-95" />
        <div className="relative max-w-3xl mx-auto px-6 mt-8">
          <p className="font-display tracking-[0.4em] uppercase text-xs text-rose-glow/80 mb-4">{a.eyebrow}</p>
          <h1 className="font-display text-3xl sm:text-5xl text-rose-glow glow-text text-balance">
            Sweet Sin of Tuscany <span className="font-serif-italic text-crimson">{a.h1Sub}</span>
          </h1>
          <div className="mt-6"><PlayButton label={t.common.playFreeBrowser} /></div>
          <p className="mt-6 font-serif text-lg sm:text-xl text-foreground/80 text-balance">{a.intro}</p>
        </div>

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

      <section className="px-6 py-16 max-w-6xl mx-auto">
        <div className="ornament-divider mb-10 text-xs tracking-[0.4em] uppercase">{a.why}</div>
        <div className="grid gap-5 sm:grid-cols-2">
          {a.reasons.map((r) => (
            <div key={r.t} className="border border-crimson/30 bg-card p-6 rounded-sm">
              <h2 className="font-display text-xl text-rose-glow mb-2">{r.t}</h2>
              <p className="font-serif text-foreground/80">{r.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="px-6 py-16 max-w-3xl mx-auto">
        <div className="ornament-divider mb-10 text-xs tracking-[0.4em] uppercase">{a.glance}</div>
        <dl className="border border-border rounded-sm divide-y divide-border">
          {a.facts.map((f) => (
            <div key={f.k} className="grid grid-cols-3 gap-4 px-5 py-3">
              <dt className="text-xs uppercase tracking-[0.2em] text-muted-foreground self-center">{f.k}</dt>
              <dd className="col-span-2 font-serif text-foreground/90">{f.v}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="px-6 py-16 max-w-6xl mx-auto">
        <div className="ornament-divider mb-10 text-xs tracking-[0.4em] uppercase">{a.meetWomen}</div>
        <div className="grid gap-5 grid-cols-1 md:grid-cols-3">
          {chars.map((c, i) => (
            <LocLink key={c.n} page="/world" className="group relative block aspect-[3/4] overflow-hidden rounded-sm border border-crimson/30">
              <img src={c.img} alt={c.n} loading="lazy" decoding="async" width={1080} height={1920} className="absolute inset-0 w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-card via-card/40 to-transparent" />
              <div className="absolute bottom-0 p-6">
                <h3 className="font-display text-2xl text-rose-glow">{c.n}</h3>
                <p className="font-serif-italic text-foreground/80">{t.home.choices[i]}</p>
              </div>
            </LocLink>
          ))}
        </div>
        <p className="mt-6 text-center text-sm text-muted-foreground font-serif-italic">
          {rich(a.meetAll, { games: (c) => <LocLink page="/world" className={LINK}>{c}</LocLink> })}
        </p>
      </section>

      <section className="px-6 py-16 max-w-6xl mx-auto">
        <div className="ornament-divider mb-10 text-xs tracking-[0.4em] uppercase">{t.world.screenshots}</div>
        <div className="grid gap-4 sm:grid-cols-3">
          {[shot1, shot2, shot3].map((s, i) => (
            <img key={i} src={s} alt={`Sweet Sin of Tuscany screenshot ${i + 1}`} loading="lazy" decoding="async" className="w-full aspect-video object-cover rounded-sm border border-border" />
          ))}
        </div>
      </section>

      <section className="px-6 py-16 max-w-3xl mx-auto font-serif text-foreground/80 space-y-4">
        <div className="ornament-divider mb-10 text-xs tracking-[0.4em] uppercase">{a.quick}</div>
        {a.qa.map((item) => (
          <p key={item.q}><strong className="text-rose-glow">{item.q}</strong> {item.a}</p>
        ))}
        <p>{rich(a.more, { faq: (c) => <LocLink page="/faq" className={LINK}>{c}</LocLink> })}</p>
      </section>

      <section className="relative px-6 py-24 text-center">
        <div className="absolute inset-0 bg-ember opacity-50" />
        <div className="relative max-w-2xl mx-auto">
          <h2 className="font-display text-4xl sm:text-5xl glow-text text-balance">
            {rich(t.home.call, { b: (c) => <span className="font-serif-italic text-crimson">{c}</span> })}
          </h2>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <PlayButton label={t.common.playFreeBrowser} />
            <a href={PATREON_URL} target="_blank" rel="noopener noreferrer" onClick={() => trackPatreonClick(window.location.pathname)} className="inline-flex items-center px-6 py-4 font-display tracking-[0.2em] uppercase text-sm text-rose-glow border border-crimson/40 hover:bg-romance/40 transition-all rounded-sm">{t.story.supportPatreon}</a>
            <a href={DISCORD_URL} target="_blank" rel="noopener noreferrer" onClick={() => trackDiscordClick(window.location.pathname)} className="inline-flex items-center px-6 py-4 font-display tracking-[0.2em] uppercase text-sm text-foreground bg-discord hover:bg-discord-hover rounded-sm transition-colors">{t.common.joinDiscord}</a>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
