import { useEffect, useRef, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { ITCH_URL, PATREON_URL } from "@/lib/links";
import { trackPatreonClick, trackItchClick } from "@/lib/analytics";
import sweetSinLogo from "@/assets/sweet-sin-logo.png";
import coverBeach from "@/assets/cover-beach-1.webp";
import tuscanHills from "@/assets/a08.webp";
import villa from "@/assets/g09.webp";
import sofiaSwing from "@/assets/cover-no1-big-moon.webp";
import { characterSlugs, characters } from "@/lib/characters";
import socialCover from "@/assets/tuscany-social-cover.jpg.asset.json";

export const Route = createFileRoute("/world")({
  head: () => ({
    meta: [
      { title: "Sweet Sin of Tuscany Game & Characters | Vows & Vices Studio" },
      {
        name: "description",
        content:
          "Sweet Sin of Tuscany by Vows & Vices: story and heroines Sofia, Emily, Gloria, Mia, Bianca and Paola. For fans of games like Eternum.",
      },
      { property: "og:title", content: "Sweet Sin of Tuscany Game & Characters | Vows & Vices Studio" },
      {
        property: "og:description",
        content:
          "Sweet Sin of Tuscany by Vows & Vices: story and heroines Sofia, Emily, Gloria, Mia, Bianca and Paola. For fans of games like Eternum.",
      },
      { property: "og:url", content: "https://vowsandvicesstudio.com/world" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: `https://vowsandvicesstudio.com${socialCover.url}` },
      { name: "twitter:image", content: `https://vowsandvicesstudio.com${socialCover.url}` },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Sweet Sin of Tuscany Game & Characters | Vows & Vices Studio" },
      { name: "twitter:description", content: "Sweet Sin of Tuscany by Vows & Vices: story and heroines Sofia, Emily, Gloria, Mia, Bianca and Paola. For fans of games like Eternum." },
    ],
    links: [{ rel: "canonical", href: "https://vowsandvicesstudio.com/world" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "VideoGame",
          name: "Sweet Sin of Tuscany",
          url: "https://vowsandvicesstudio.com/world",
          sameAs: ["https://vowsandvices.itch.io/sweet-sin-of-tuscany"],
          genre: ["Visual novel", "Romance"],
          contentRating: "Mature 18+",
          gamePlatform: ["PC", "Mac", "Web browser", "Android"],
          isAccessibleForFree: true,
          publisher: { "@type": "Organization", name: "Vows & Vices Studio", url: "https://vowsandvicesstudio.com" },
          description: "Sweet Sin of Tuscany by Vows & Vices: story and heroines Sofia, Emily, Gloria, Mia, Bianca and Paola. For fans of games like Eternum.",
          character: [
            { "@type": "Person", name: "Sofia", url: "https://vowsandvicesstudio.com/characters/sofia" },
            { "@type": "Person", name: "Emily", url: "https://vowsandvicesstudio.com/characters/emily" },
            { "@type": "Person", name: "Gloria", url: "https://vowsandvicesstudio.com/characters/gloria" },
            { "@type": "Person", name: "Mia", url: "https://vowsandvicesstudio.com/characters/mia" },
            { "@type": "Person", name: "Bianca", url: "https://vowsandvicesstudio.com/characters/bianca" },
            { "@type": "Person", name: "Paola", url: "https://vowsandvicesstudio.com/characters/paola" },
            { "@type": "Person", name: "Luca", url: "https://vowsandvicesstudio.com/characters/luca" },
          ],
        }),
      },
    ],
  }),
  component: GamesPage,
});

const screenshots = [
  { img: villa, caption: "Inside the villa" },
  { img: sofiaSwing, caption: "Moon called" },
  { img: tuscanHills, caption: "Tuscan hills" },
  { img: coverBeach, caption: "Under the Tuscan sun" },
];

type Character = (typeof characters)[number];

function CharacterCard({ character: c }: { character: Character }) {
  const [open, setOpen] = useState(false);
  const hasDescription = Boolean(c.description);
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
          {c.description}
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
    <ItchEmbed />
  );
}


function GamesPage() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />

      {/* INTRO */}
      <section className="relative pt-40 pb-16 px-6 text-center">
        <h1 className="font-display text-4xl sm:text-6xl text-rose-glow glow-text text-balance">
          Games & Characters
        </h1>
        <p className="mt-6 max-w-2xl mx-auto font-serif-italic text-rose-glow/80 text-lg">
          Discover the games of Vows & Vices Studio. Sweet Sin of Tuscany, our first 18+ visual novel of forbidden love
          and family secrets.
        </p>
        <div className="mt-8 flex justify-center">
          <a
            href={ITCH_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-8 py-3 font-display tracking-[0.2em] uppercase text-xs sm:text-sm text-foreground bg-romance rounded-sm shadow-[0_0_60px_oklch(0.52_0.20_18/0.35)] hover:shadow-[0_0_80px_oklch(0.52_0.20_18/0.6)] transition-all duration-500 border border-crimson/40"
            onClick={() => trackItchClick(window.location.pathname)}
          >
            
            Play Free in Browser or Download
          </a>
        </div>
        <div className="mt-6 flex justify-center">
          <div className="w-full min-w-0 max-w-[574px] rounded-2xl border-[3px] border-neon-pink p-1 shadow-[0_0_34px_oklch(0.716_0.189_356/0.6)]">
            <iframe
              frameBorder="0"
              loading="lazy"
              className="block w-full rounded-xl"
              src="https://itch.io/embed/4640956?border_width=0&bg_color=330308&fg_color=F4B0AF&link_color=C1133A&border_color=330308"
              width="560"
              height="175"
            >
              <a href="https://vowsandvices.itch.io/sweet-sin-of-tuscany">Sweet Sin of Tuscany by Vows and Vices</a>
            </iframe>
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
              <p className="text-xs uppercase tracking-[0.3em] text-crimson mb-3">Featured</p>
              <h2 className="font-display text-4xl sm:text-5xl text-rose-glow mb-5">
                <span className="font-serif-italic text-crimson">Sweet Sin</span> of Tuscany
              </h2>
              <p className="font-serif-italic text-rose-glow/85 text-lg mb-5">
                Our first 18+ visual novel, a story of long lost, forbidden love and the consequences of years of forced
                separation.
              </p>
              <p className="text-foreground/75 leading-relaxed mb-8">
                While enjoying a well-deserved week off in the Tuscan paradise, an unexpected visitor turns your world
                upside down. Your family's web of lies and the dark secret it hides is about to unravel.
              </p>

              <div className="flex flex-wrap gap-3">
                <Link
                  to="/story"
                  className="inline-flex items-center px-6 py-3 font-display tracking-[0.2em] uppercase text-xs bg-romance border border-crimson/40 rounded-sm hover:shadow-[0_0_60px_oklch(0.52_0.20_18/0.5)] transition-all"
                >
                  Read the Story
                </Link>
                <span className="inline-flex items-center px-4 py-3 font-display tracking-[0.2em] uppercase text-xs text-muted-foreground border border-border/60 rounded-sm">
                  Mature · 18+
                </span>
              </div>
            </div>
          </div>
        </article>

        {/* CHARACTERS */}
        <div className="mt-16">
          <div className="ornament-divider mb-3 text-xs tracking-[0.4em] uppercase">Meet the characters</div>
          <p className="text-center text-sm text-muted-foreground mb-8 font-serif-italic">
            From Episode 1. More love interests are planned in later episodes.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {characters.map((c) => (
              <CharacterCard key={c.name} character={c} />
            ))}
          </div>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {characters
              .filter((c) => characterSlugs.includes(c.slug))
              .map((c) => (
                <Link
                  key={c.slug}
                  to="/characters/$slug"
                  params={{ slug: c.slug }}
                  className="px-5 py-2 text-xs sm:text-sm uppercase tracking-[0.2em] text-rose-glow border border-crimson/40 hover:border-crimson rounded-sm"
                >
                  {c.name}'s story →
                </Link>
              ))}
          </div>
        </div>

        {/* SCREENSHOTS */}
        <div className="mt-16">
          <div className="ornament-divider mb-8 text-xs tracking-[0.4em] uppercase">Screenshots</div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {screenshots.map((s, i) => (
              <figure
                key={i}
                className="relative aspect-[4/3] overflow-hidden rounded-sm border border-border/60 bg-card group"
              >
                <img
                  src={s.img}
                  alt={s.caption}
                  loading="lazy"
                  className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                />
                <figcaption className="absolute bottom-0 inset-x-0 p-3 text-xs uppercase tracking-[0.2em] text-rose-glow/90 bg-gradient-to-t from-ink/90 to-transparent">
                  {s.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>

        {/* MORE COMING */}
        <div className="mt-20 text-center border-t border-border/40 pt-16">
          <p className="text-xs uppercase tracking-[0.4em] text-rose-glow/60 mb-4">More to come</p>
          <h3 className="font-display text-3xl sm:text-4xl text-rose-glow/90">
            New stories are being whispered in the studio.
          </h3>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
            Vows & Vices Studio is just getting started. Future chapters will be announced here.
          </p>
          <p className="mt-6 font-serif-italic text-rose-glow/85 text-lg max-w-2xl mx-auto">
            Every whisper, every reveal, and every new chapter is first shared with our Patreon family. Join us there
            for sneak peeks, story and character influence polls, behind-the-scenes content, and announcements before
            anyone else.
          </p>

          <div className="mt-8 flex justify-center">
            <a
              href={PATREON_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackPatreonClick(window.location.pathname)}
              className="inline-flex items-center px-6 py-3 font-display tracking-[0.2em] uppercase text-xs bg-romance border border-crimson/40 rounded-sm hover:shadow-[0_0_60px_oklch(0.52_0.20_18/0.5)] transition-all"
            >
              Join us on Patreon
            </a>
          </div>

          <p className="mt-6 text-sm text-muted-foreground max-w-xl mx-auto">
            Love the story? Support us to keep it growing.
          </p>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
