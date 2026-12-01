import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import villa from "@/assets/villa-interior.jpg";
import socialCover from "@/assets/tuscany-social-cover.jpg.asset.json";
import { ITCH_URL, PATREON_URL } from "@/lib/links";
import { trackItchClick, trackPatreonClick } from "@/lib/analytics";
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
              <a
                href={PATREON_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackPatreonClick(window.location.pathname)}
                className="inline-flex items-center justify-center px-6 py-4 font-display tracking-[0.2em] uppercase text-sm text-rose-glow border border-crimson/40 hover:bg-romance/40 transition-all rounded-sm"
              >
                {s.supportPatreon}
              </a>
            </div>
          </div>
        </article>
      </section>

      <SiteFooter />
    </div>
  );
}
