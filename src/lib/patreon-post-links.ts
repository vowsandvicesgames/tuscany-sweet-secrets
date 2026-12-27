export function patreonPostUrl(value: string | null | undefined, postId?: string): string {
  const fallback = postId && /^\d+$/.test(postId)
    ? `https://www.patreon.com/posts/${postId}`
    : "https://www.patreon.com/VowsandVicesStudio";
  if (!value?.trim()) return fallback;
  try {
    const url = new URL(value, "https://www.patreon.com");
    if (!["patreon.com", "www.patreon.com"].includes(url.hostname)
      || !["http:", "https:"].includes(url.protocol)) return fallback;
    url.protocol = "https:";
    return url.href;
  } catch {
    return fallback;
  }
}

// Only repair the importer-generated footer; leave the author's other links alone.
export function fixPatreonUpdateLink(body: string): string {
  return body.replace(
    /(<p>\s*Read the full update\s*<a\b[^>]*\bhref=)(["'])([^"']*)\2/gi,
    (_match, prefix: string, quote: string, url: string) =>
      `${prefix}${quote}${patreonPostUrl(url)}${quote}`,
  );
}