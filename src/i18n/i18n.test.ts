import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { LOCALES, LOCALIZED_PAGES, getDict, localizedPath, splitPath, switchTarget } from "./core";

const tagNames = (text: string) => [...text.matchAll(/<(\w+)>/g)].map((m) => m[1]).sort();

function collect(value: unknown, path: string, out: Record<string, string>) {
  if (typeof value === "string") out[path] = value;
  else if (value && typeof value === "object")
    for (const [k, v] of Object.entries(value)) collect(v, `${path}.${k}`, out);
}

describe("website languages", () => {
  it("offers English plus Turkish, Indonesian, Brazilian Portuguese, Spanish, German and French", () => {
    assert.deepEqual([...LOCALES], ["en", "tr", "id", "pt-br", "es", "de", "fr"]);
  });

  it("translates Home, Story, Games, FAQ and Episode 2", () => {
    assert.deepEqual([...LOCALIZED_PAGES], ["/", "/story", "/world", "/faq", "/episode-2"]);
  });

  it("keeps English at the root and prefixes other languages", () => {
    assert.equal(localizedPath("/", "en"), "/");
    assert.equal(localizedPath("/", "tr"), "/tr");
    assert.equal(localizedPath("/story", "pt-br"), "/pt-br/story");
    assert.deepEqual(splitPath("/de/episode-2"), { locale: "de", page: "/episode-2" });
    assert.deepEqual(splitPath("/blog/some-post"), { locale: "en", page: "/blog/some-post" });
  });

  it("never sends the blog to a translated address", () => {
    assert.equal(switchTarget("/blog", "tr"), "/tr");
    assert.equal(switchTarget("/blog/some-post", "en"), "/blog/some-post");
    assert.equal(switchTarget("/fr/faq", "es"), "/es/faq");
    assert.equal(switchTarget("/fr/faq", "en"), "/faq");
  });

  it("keeps every link placeholder in every translation", () => {
    const english: Record<string, string> = {};
    collect(getDict("en"), "", english);
    for (const locale of LOCALES) {
      const translated: Record<string, string> = {};
      collect(getDict(locale), "", translated);
      assert.deepEqual(Object.keys(translated).sort(), Object.keys(english).sort());
      for (const [key, text] of Object.entries(english)) {
        assert.deepEqual(tagNames(translated[key] ?? ""), tagNames(text), `${locale}${key}`);
        assert.equal((translated[key] ?? "").includes("{name}"), text.includes("{name}"), `${locale}${key}`);
      }
    }
  });
});
