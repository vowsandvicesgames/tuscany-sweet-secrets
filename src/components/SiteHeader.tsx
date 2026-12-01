import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import vvLogo from "@/assets/vows-vices-logo.webp";
import { ITCH_URL, PATREON_URL } from "@/lib/links";
import { trackPatreonClick } from "@/lib/analytics";
import { LocLink, useT } from "@/i18n";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";

const DESKTOP_LINK =
  "px-1.5 sm:px-3 py-2 font-display tracking-[0.15em] sm:tracking-widest uppercase text-[10px] sm:text-xs text-foreground/70 hover:text-rose-glow transition-colors whitespace-nowrap";
const MOBILE_LINK =
  "px-2 py-3 font-display tracking-[0.2em] uppercase text-sm text-foreground/80 hover:text-rose-glow transition-colors border-b border-border/20";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const t = useT();
  const close = () => setOpen(false);

  const links = (className: string, onClick?: () => void) => (
    <>
      <LocLink page="/" exactActiveClassName="text-rose-glow" onClick={onClick} className={className}>
        {t.nav.home}
      </LocLink>
      <LocLink page="/story" exactActiveClassName="text-rose-glow" onClick={onClick} className={className}>
        {t.nav.story}
      </LocLink>
      <LocLink page="/world" exactActiveClassName="text-rose-glow" onClick={onClick} className={className}>
        {t.nav.games}
      </LocLink>
      <Link
        to="/blog"
        activeOptions={{ exact: true }}
        activeProps={{ className: "text-rose-glow" }}
        onClick={onClick}
        className={className}
      >
        {t.nav.blog}
      </Link>
      <LocLink page="/faq" exactActiveClassName="text-rose-glow" onClick={onClick} className={className}>
        {t.nav.faq}
      </LocLink>
      <Link
        to="/studio"
        activeOptions={{ exact: true }}
        activeProps={{ className: "text-rose-glow" }}
        onClick={onClick}
        className={className}
      >
        {t.nav.studio}
      </Link>
    </>
  );

  return (
    <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-background/60 border-b border-border/40">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 py-3 sm:py-4 flex items-center justify-between gap-1 sm:gap-2">
        <LocLink page="/" className="flex items-center gap-2 sm:gap-3 group shrink-0" onClick={close}>
          <img src={vvLogo} alt="Vows & Vices Studio" width={40} height={40} className="w-9 h-9 sm:w-10 sm:h-10 rounded-full opacity-90 group-hover:opacity-100 transition-opacity" />
          <span className="font-display text-sm tracking-[0.25em] uppercase text-rose-glow hidden xl:inline">Vows &amp; Vices</span>
        </LocLink>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-0 sm:gap-2 text-sm">
          {links(DESKTOP_LINK)}
          <a
            href={ITCH_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-1 sm:ml-3 px-2 sm:px-4 py-1.5 sm:py-2 font-display tracking-[0.15em] sm:tracking-widest uppercase text-[10px] sm:text-xs text-rose-glow border border-crimson/40 rounded-sm hover:bg-romance hover:shadow-[0_0_30px_oklch(0.52_0.20_18/0.5)] transition-all whitespace-nowrap"
          >
            {t.nav.playFree}
          </a>
          <a
            href={PATREON_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackPatreonClick(window.location.pathname)}
            className="ml-1 sm:ml-3 px-2 sm:px-4 py-1.5 sm:py-2 font-display tracking-[0.15em] sm:tracking-widest uppercase text-[10px] sm:text-xs text-foreground bg-romance border border-crimson/40 rounded-sm hover:shadow-[0_0_30px_oklch(0.52_0.20_18/0.5)] transition-all"
          >
            Patreon
          </a>
          <div className="ml-1 sm:ml-3">
            <LanguageSwitcher />
          </div>
        </nav>

        {/* Mobile: language + hamburger */}
        <div className="lg:hidden flex items-center gap-2">
          <LanguageSwitcher />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
            aria-expanded={open}
            className="inline-flex items-center justify-center w-10 h-10 text-rose-glow border border-crimson/40 rounded-sm hover:bg-romance/40 transition-colors"
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu panel */}
      {open && (
        <nav className="lg:hidden border-t border-border/40 bg-background/95 backdrop-blur-md px-6 py-4 flex flex-col gap-1">
          {links(MOBILE_LINK, close)}
          <div className="flex gap-3 pt-4">
            <a
              href={ITCH_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 text-center px-4 py-3 font-display tracking-[0.2em] uppercase text-xs text-rose-glow border border-crimson/40 rounded-sm hover:bg-romance transition-all"
            >
              {t.nav.playFree}
            </a>
            <a
              href={PATREON_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackPatreonClick(window.location.pathname)}
              className="flex-1 text-center px-4 py-3 font-display tracking-[0.2em] uppercase text-xs text-foreground bg-romance border border-crimson/40 rounded-sm hover:shadow-[0_0_30px_oklch(0.52_0.20_18/0.5)] transition-all"
            >
              Patreon
            </a>
          </div>
        </nav>
      )}

      <LocLink
        page="/episode-2"
        className="block text-center py-2.5 px-4 font-display tracking-[0.25em] uppercase text-xs text-rose-glow bg-romance/40 hover:bg-romance/60 hover:text-foreground transition-colors"
      >
        {t.nav.ep2Bar}
      </LocLink>
    </header>
  );
}
