/** Format card previews without showing a partial final word from imported excerpts. */
export function formatBlogExcerpt(excerpt: string): string {
  const text = excerpt.trim();
  if (text.length < 300) return text;

  const preview = text.slice(0, 300).replace(/\s+\S*$/, "").trimEnd();
  // A single long token has no safe word boundary to display.
  return preview.length < 300 ? `${preview}...` : "...";
}