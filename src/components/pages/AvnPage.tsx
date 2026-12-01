import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { ITCH_URL, PATREON_URL, DISCORD_URL } from "@/lib/links";
import { trackItchClick, trackPatreonClick, trackDiscordClick } from "@/lib/analytics";
import cover from "@/assets/main-wallpaper-ssot-censored.webp.asset.json";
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
        <img src={cover.url} alt={t.home.heroAlt} loading="eager" fetchPriority="high" decoding="async" width={1920} height={1080} className="w-full h-auto opacity-95" />
        <div className="relative max-w-3xl mx-auto px-6 mt-10">
          <p className="font-display tracking-[0.4em] uppercase text-xs text-rose-glow/80 mb-4">{a.eyebrow}</p>
          <h1 className="font-display text-4xl sm:text-6xl text-rose-glow glow-text text-balance">
            Sweet Sin of Tuscany <span className="font-serif-italic text-crimson">{a.h1Sub}</span>
          </h1>
          <p className="mt-6 font-serif text-lg sm:text-xl text-foreground/80 text-balance">{a.intro}</p>
          <div className="mt-8"><PlayButton label={t.common.playFreeBrowser} /></div>
        </div>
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
