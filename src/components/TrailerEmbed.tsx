import { useState } from "react";
import { Play } from "lucide-react";
import { useT } from "@/i18n";
import { trackClick } from "@/lib/analytics";

const TRAILER_ID = "9V5E_EE0mgE";
const POSTER_URL = `https://i.ytimg.com/vi/${TRAILER_ID}/maxresdefault.jpg`;

/** Promo trailer: shows only a poster until the visitor presses play, so YouTube never slows page load. */
export function TrailerEmbed({ className = "" }: { className?: string }) {
  const h = useT().home;
  const [playing, setPlaying] = useState(false);

  return (
    <section className={`relative px-6 ${className}`} aria-label={h.trailer}>
      <div className="max-w-4xl mx-auto">
        <div className="ornament-divider mb-5 text-xs tracking-[0.4em] uppercase">{h.trailer}</div>
        <div className="relative aspect-video overflow-hidden rounded-[6px] border-2 border-crimson bg-card shadow-[0_0_18px_var(--crimson)]">
          {playing ? (
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${TRAILER_ID}?autoplay=1&rel=0`}
              title={h.trailer}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              className="absolute inset-0 size-full"
            />
          ) : (
            <button
              type="button"
              onClick={() => {
                trackClick("trailer_play", { page_location: window.location.pathname });
                setPlaying(true);
              }}
              aria-label={h.playTrailer}
              className="group absolute inset-0 size-full cursor-pointer"
            >
              <img
                src={POSTER_URL}
                alt=""
                loading="lazy"
                decoding="async"
                width={1280}
                height={720}
                className="absolute inset-0 size-full object-cover"
              />
              <span className="absolute inset-0 bg-background/25 transition-colors group-hover:bg-background/10" />
              <span className="absolute left-1/2 top-1/2 flex size-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-crimson text-foreground shadow-[0_0_24px_var(--crimson)] transition-transform group-hover:scale-110 sm:size-20">
                <Play className="size-7 translate-x-0.5 fill-current sm:size-9" aria-hidden="true" />
              </span>
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
