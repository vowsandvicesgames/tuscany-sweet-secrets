import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { Globe } from "lucide-react";
import { LOCALES, LOCALE_NAMES, HTML_LANG, splitPath, switchTarget, useT } from "@/i18n";

export function LanguageSwitcher() {
  const { pathname } = useLocation();
  const { locale } = splitPath(pathname);
  const t = useT();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={t.nav.language}
        aria-haspopup="true"
        aria-expanded={open}
        className="inline-flex items-center justify-center gap-1.5 h-10 lg:h-auto px-2.5 lg:py-2 font-display tracking-widest uppercase text-xs text-rose-glow border border-crimson/40 rounded-sm hover:bg-romance/40 transition-colors"
      >
        <Globe className="w-4 h-4" aria-hidden="true" />
        {HTML_LANG[locale]}
      </button>
      {open && (
        <ul className="absolute right-0 top-full mt-2 min-w-[11rem] py-1 bg-background border border-crimson/40 rounded-sm shadow-[0_0_30px_oklch(0.52_0.20_18/0.35)] z-50">
          {LOCALES.map((l) => (
            <li key={l}>
              <Link
                // switchTarget only returns registered routes, so the cast is safe.
                to={switchTarget(pathname, l) as "/"}
                hrefLang={HTML_LANG[l]}
                lang={HTML_LANG[l]}
                aria-current={l === locale ? "true" : undefined}
                onClick={() => setOpen(false)}
                className={`block px-4 py-2 font-serif text-sm transition-colors hover:bg-romance/40 hover:text-rose-glow ${
                  l === locale ? "text-rose-glow" : "text-foreground/80"
                }`}
              >
                {LOCALE_NAMES[l]}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
