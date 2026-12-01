import { Fragment, type ComponentProps, type ReactNode } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { en, type Dict } from "./en";
import { tr } from "./tr";
import { id } from "./id";
import { ptBr } from "./pt-br";
import { es } from "./es";
import { de } from "./de";
import { fr } from "./fr";

export const SITE_URL = "https://vowsandvicesstudio.com";

export const LOCALES = ["en", "tr", "id", "pt-br", "es", "de", "fr"] as const;
export type Locale = (typeof LOCALES)[number];

export const LOCALE_NAMES: Record<Locale, string> = {
  en: "English",
  tr: "Türkçe",
  id: "Bahasa Indonesia",
  "pt-br": "Português (BR)",
  es: "Español",
  de: "Deutsch",
  fr: "Français",
};

export const HTML_LANG: Record<Locale, string> = {
  en: "en",
  tr: "tr",
  id: "id",
  "pt-br": "pt-BR",
  es: "es",
  de: "de",
  fr: "fr",
};

const DICTS: Record<Locale, Dict> = { en, tr, id, "pt-br": ptBr, es, de, fr };

/** Pages that exist in every language. The blog and everything else stay English-only. */
export const LOCALIZED_PAGES = ["/", "/story", "/world", "/faq", "/episode-2"] as const;
export type LocalizedPage = (typeof LOCALIZED_PAGES)[number];

export function isTranslatedLocale(value: string): value is Exclude<Locale, "en"> {
  return value !== "en" && (LOCALES as readonly string[]).includes(value);
}

export function asLocale(value: string | undefined): Locale {
  return value && isTranslatedLocale(value) ? value : "en";
}

export function getDict(locale: Locale): Dict {
  return DICTS[locale];
}

/** Splits a pathname into its language and the language-neutral page path. */
export function splitPath(pathname: string): { locale: Locale; page: string } {
  const [, first = "", ...rest] = pathname.split("/");
  if (isTranslatedLocale(first)) {
    const page = `/${rest.join("/")}`.replace(/\/+$/, "") || "/";
    return { locale: first, page };
  }
  return { locale: "en", page: pathname.replace(/\/+$/, "") || "/" };
}

export function isLocalizedPage(page: string): page is LocalizedPage {
  return (LOCALIZED_PAGES as readonly string[]).includes(page);
}

export function localizedPath(page: LocalizedPage, locale: Locale): string {
  if (locale === "en") return page;
  return page === "/" ? `/${locale}` : `/${locale}${page}`;
}

/** Where the language switcher sends a visitor: same page when translated, otherwise that language's home. */
export function switchTarget(pathname: string, target: Locale): string {
  const { page } = splitPath(pathname);
  if (isLocalizedPage(page)) return localizedPath(page, target);
  return target === "en" ? pathname : localizedPath("/", target);
}

/** Canonical + hreflang links for a translated page. */
export function alternateLinks(page: LocalizedPage, locale: Locale) {
  return [
    { rel: "canonical", href: `${SITE_URL}${localizedPath(page, locale)}` },
    ...LOCALES.map((l) => ({
      rel: "alternate",
      hrefLang: HTML_LANG[l],
      href: `${SITE_URL}${localizedPath(page, l)}`,
    })),
    { rel: "alternate", hrefLang: "x-default", href: `${SITE_URL}${page}` },
  ];
}

export function useLocale(): Locale {
  const { pathname } = useLocation();
  return splitPath(pathname).locale;
}

export function useT(): Dict {
  return getDict(useLocale());
}

type LocLinkProps = Omit<ComponentProps<"a">, "href"> & {
  page: LocalizedPage;
  locale?: Locale;
  exactActiveClassName?: string;
};

/** Link to a translated page that keeps the visitor in their current language. */
export function LocLink({ page, locale, exactActiveClassName, ...rest }: LocLinkProps) {
  const current = useLocale();
  // Every value localizedPath returns is a registered route (/$lang/...), so the cast is safe.
  const to = localizedPath(page, locale ?? current) as "/";
  return (
    <Link
      to={to}
      {...(exactActiveClassName
        ? { activeOptions: { exact: true }, activeProps: { className: exactActiveClassName } }
        : {})}
      {...rest}
    />
  );
}

/** Renders "text with <tag>marked parts</tag>" using the given tag renderers. */
export function rich(text: string, tags: Record<string, (children: string) => ReactNode>): ReactNode[] {
  const out: ReactNode[] = [];
  const re = /<(\w+)>(.*?)<\/\1>/gs;
  let last = 0;
  let i = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    const name = m[1] ?? "";
    const inner = m[2] ?? "";
    const render = tags[name];
    out.push(<Fragment key={i++}>{render ? render(inner) : inner}</Fragment>);
    last = re.lastIndex;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}
