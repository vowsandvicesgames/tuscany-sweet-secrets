import type { Locale } from "./index";

/** Translated character backstories, keyed by character slug. Loaded per language so English visitors don't download them. */
export async function loadStories(locale: Locale): Promise<Record<string, string>> {
  switch (locale) {
    case "tr":
      return (await import("./stories/tr")).stories;
    case "id":
      return (await import("./stories/id")).stories;
    case "pt-br":
      return (await import("./stories/pt-br")).stories;
    case "es":
      return (await import("./stories/es")).stories;
    case "de":
      return (await import("./stories/de")).stories;
    case "fr":
      return (await import("./stories/fr")).stories;
    default:
      return {};
  }
}
