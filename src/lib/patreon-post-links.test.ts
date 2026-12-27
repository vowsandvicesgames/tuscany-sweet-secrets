import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { fixPatreonUpdateLink, patreonPostUrl } from "./patreon-post-links";

describe("Patreon full update links", () => {
  it("sends the reported relative post address to Patreon, not our site", () => {
    assert.equal(patreonPostUrl("/VowsandVicesStudio/posts/lewdverse-2026-178853479"),
      "https://www.patreon.com/VowsandVicesStudio/posts/lewdverse-2026-178853479");
  });
  it("preserves an already complete Patreon post address", () => {
    const url = "https://www.patreon.com/posts/178853479";
    assert.equal(patreonPostUrl(url), url);
  });
  it("uses the actual post ID when the importer receives no URL", () => {
    assert.equal(patreonPostUrl(null, "178853479"), "https://www.patreon.com/posts/178853479");
  });
  it("does not allow unsafe or unrelated destinations in generated footers", () => {
    for (const url of ["javascript:alert(1)", "https://example.com/posts/1", "//example.com/1"]) {
      assert.equal(patreonPostUrl(url, "178853479"), "https://www.patreon.com/posts/178853479");
    }
  });
  it("repairs the existing footer without changing other links or text", () => {
    const body = '<p><a href="/other">Original link</a></p><p>Read the full update <a href="/posts/178853479" target="_blank"><strong>HERE</strong></a>.</p>';
    assert.equal(fixPatreonUpdateLink(body), body.replace('href="/posts/178853479"', 'href="https://www.patreon.com/posts/178853479"'));
  });
});