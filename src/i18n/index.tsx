import { Fragment, type ComponentProps, type ReactNode } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import type { Dict } from "./en";
import { getDict, localizedPath, splitPath, type Locale, type LocalizedPage } from "./core";

export * from "./core";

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
  hash?: string;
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
