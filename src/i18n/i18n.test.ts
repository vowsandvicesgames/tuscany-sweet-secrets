import { describe, expect, it } from "vitest";
import { LOCALES, LOCALIZED_PAGES, getDict, localizedPath, splitPath, switchTarget } from "./index";

const tagNames = (text: string) => [...text.matchAll(/<(\w+)>/g)].map((m) => m[1]).sort();

function collect(value: unknown, path: string, out: Record<string, string>) {
  if (typeof value === "string") out[path] = value;
  else if (value && typeof value === "object")
    for (const [k, v] of Object.entries(value)) collect(v, `${path}.${k}`, out);
}

describe("website languages", () => {
  it("offers English plus Turkish, Indonesian, Brazilian Portuguese, Spanish, German and French", () => {
    expect([...LOCALES]).toEqual(["en", "tr", "id", "pt-br", "es", "de", "fr"]);
  });

  it("translates Home, Story, Games, FAQ and Episode 2", () => {
    expect([...LOCALIZED_PAGES]).toEqual(["/", "/story", "/world", "/faq", "/episode-2"]);
  });

  it("keeps English at the root and prefixes other languages", () => {
    expect(localizedPath("/", "en")).toBe("/");
    expect(localizedPath("/", "tr")).toBe("/tr");
    expect(localizedPath("/story", "pt-br")).toBe("/pt-br/story");
    expect(splitPath("/de/episode-2")).toEqual({ locale: "de", page: "/episode-2" });
    expect(splitPath("/blog/some-post")).toEqual({ locale: "en", page: "/blog/some-post" });
  });

  it("never sends the blog to a translated address", () => {
    expect(switchTarget("/blog", "tr")).toBe("/tr");
    expect(switchTarget("/blog/some-post", "en")).toBe("/blog/some-post");
    expect(switchTarget("/fr/faq", "es")).toBe("/es/faq");
    expect(switchTarget("/fr/faq", "en")).toBe("/faq");
  });

  it("keeps every link placeholder in every translation", () => {
    const english: Record<string, string> = {};
    collect(getDict("en"), "", english);
    for (const locale of LOCALES) {
      const translated: Record<string, string> = {};
      collect(getDict(locale), "", translated);
      expect(Object.keys(translated).sort()).toEqual(Object.keys(english).sort());
      for (const [key, text] of Object.entries(english)) {
        expect(tagNames(translated[key] ?? ""), `${locale}${key}`).toEqual(tagNames(text));
        expect((translated[key] ?? "").includes("{name}"), `${locale}${key}`).toBe(text.includes("{name}"));
      }
    }
  });
});
