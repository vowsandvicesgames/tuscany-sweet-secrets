import { useState } from "react";
import { toast } from "sonner";
import { z } from "zod";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import vvLogo from "@/assets/vows-vices-logo.webp";
import socialCover from "@/assets/tuscany-social-cover.jpg.asset.json";
import { PATREON_URL } from "@/lib/links";
import { trackPatreonClick } from "@/lib/analytics";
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
        <div className="ornament-divider text-xs tracking-[0.3em] uppercase mb-10">{s.patron}</div>
        <div className="relative overflow-hidden rounded-sm border border-crimson/40 bg-card/60 p-8 sm:p-10 text-center backdrop-blur">
          <div className="absolute inset-0 bg-ember opacity-40 pointer-events-none" />
          <div className="relative">
            <h2 className="font-display text-3xl sm:text-4xl text-rose-glow glow-text">{s.patronHeading}</h2>
            <p className="mt-4 font-serif text-foreground/80 max-w-xl mx-auto">{s.patronText}</p>
            <a
              href={PATREON_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackPatreonClick(window.location.pathname)}
              className="mt-8 inline-flex items-center px-10 py-4 font-display tracking-[0.25em] uppercase text-sm bg-romance border border-crimson/40 hover:shadow-[0_0_60px_oklch(0.52_0.20_18/0.6)] transition-all rounded-sm"
            >
              {t.world.joinPatreon} ↗
            </a>
          </div>
        </div>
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
