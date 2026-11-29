import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import villa from "@/assets/villa-interior.jpg";
import socialCover from "@/assets/tuscany-social-cover.jpg.asset.json";
import { ITCH_URL, PATREON_URL } from "@/lib/links";
import { trackItchClick, trackPatreonClick } from "@/lib/analytics";

export const Route = createFileRoute("/story")({
  head: () => ({
    meta: [
      { title: "Sweet Sin of Tuscany Story — Forbidden Love & a Buried Secret" },
      {
        name: "description",
        content:
          "You play Luca, a former soldier back in a Tuscan villa after five years of exile. Childhood loves, one roof, and a family secret coming to light. Episode 1 free.",
      },
      { property: "og:title", content: "Sweet Sin of Tuscany Story — Forbidden Love & a Buried Secret" },
      {
        property: "og:description",
        content:
          "You play Luca, a former soldier back in a Tuscan villa after five years of exile. Childhood loves, one roof, and a family secret coming to light.",
      },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:url", content: "https://vowsandvicesstudio.com/story" },
      { property: "og:image", content: `https://vowsandvicesstudio.com${socialCover.url}` },
      { name: "twitter:image", content: `https://vowsandvicesstudio.com${socialCover.url}` },
    ],
    links: [{ rel: "canonical", href: "https://vowsandvicesstudio.com/story" }],
  }),
  component: StoryPage,
});

function StoryPage() {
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
          <p className="text-xs uppercase tracking-[0.4em] text-rose-glow/70">Episode 1 — Arrival</p>
          <h1 className="font-display text-5xl sm:text-7xl text-rose-glow mt-6 glow-text">The Story</h1>
          <p className="mx-auto mt-6 max-w-2xl font-serif text-base leading-relaxed text-foreground/80 sm:text-lg">
            You play Luca, a former soldier back in a Tuscan villa after five years of exile. The women he grew up
            with are under one roof again, and a family secret that has stayed buried for years is coming to light.
          </p>
        </div>
      </section>

      <section className="px-6 pb-24">
        <article className="max-w-3xl mx-auto space-y-10 text-lg sm:text-xl font-serif leading-relaxed text-foreground/85">
          <p className="font-serif-italic text-2xl text-rose-glow text-center text-balance">
            "While enjoying a well-deserved week off in the Tuscan paradise, an unexpected visitor turns your world
            upside down."
          </p>

          <div className="ornament-divider text-xs tracking-[0.3em] uppercase">A Visitor</div>
          <p>
            You came here to escape the city, your hectic job, and the echoes of past wars. The villa is always silent.
            The hills were supposed to be yours. This is your sanctuary. For one week.
          </p>
          <p>Then she walked through the door, and seven days were no longer yours alone.</p>

          <div className="ornament-divider text-xs tracking-[0.3em] uppercase">A Forbidden Love</div>
          <p>
            What follows is a story of long-lost, forbidden love and the consequences of years of forced separation. A
            love kept buried beneath social stigma, family obligations, and the careful architecture of lies your family
            built around you.
          </p>

          <div className="ornament-divider text-xs tracking-[0.3em] uppercase">A Web of Lies</div>
          <p>
            Due to these events, your family’s web of lies, the one that holds a dark secret at its center, will unravel
            thread by thread. Every unanswered question. Every awkward silence at the dinner table. Every story that
            never quite adds up.
          </p>

          <div className="ornament-divider text-xs tracking-[0.3em] uppercase">Your Choices</div>
          <ul className="space-y-6 not-prose">
            {[
              <>Will you greet her with love, or with the need to be in control?</>,
              <>Will you give your heart to one person, or to more than one?</>,
              <>Will you defend your family’s legacy, or will you let it all burn?</>,
              <>Will you go back to your old existence, or will you taste the{" "}<span className="font-serif-italic text-crimson">Sweet Sin of Tuscany?</span></>,
            ].map((q, i) => (
              <li key={i} className="border-l-2 border-crimson pl-6 font-serif-italic text-rose-glow/90 text-xl">
                {q}
              </li>
            ))}
          </ul>
          <div className="max-w-3xl mx-auto mt-16 text-center">
            <p className="font-serif-italic text-2xl text-rose-glow">Your week in Tuscany starts now.</p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
              <a href={ITCH_URL} 
                target="_blank" 
                rel="noopener noreferrer" 
                onClick={() => trackItchClick(window.location.pathname)} 
                className="inline-flex items-center justify-center px-8 py-4 font-display tracking-[0.2em] uppercase text-sm text-foreground bg-romance rounded-sm border border-crimson/40 shadow-[0_0_60px_oklch(0.52_0.20_18/0.35)] hover:shadow-[0_0_80px_oklch(0.52_0.20_18/0.6)] transition-all duration-500"
                >
                Play Free in Browser or Download
              </a>
              <a href={PATREON_URL} 
                target="_blank" 
                rel="noopener noreferrer" 
                onClick={() => trackPatreonClick(window.location.pathname)} 
                className="inline-flex items-center justify-center px-6 py-4 font-display tracking-[0.2em] uppercase text-sm text-rose-glow border border-crimson/40 hover:bg-romance/40 transition-all rounded-sm"
                >
                Support on Patreon
              </a>
            </div>
         </div>
        </article>
      </section>

      <SiteFooter />
    </div>
  );
}
