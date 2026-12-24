import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { formatBlogExcerpt } from './blog-excerpt';

describe('blog card excerpts', () => {
  it('removes an imported partial word and ends with three dots', () => {
    const prefix = `${'a '.repeat(140)}free festival `;
    const excerpt = `${prefix}${'wherever'.slice(0, 300 - prefix.length)}`;
    assert.equal(excerpt.length, 300);
    assert.equal(formatBlogExcerpt(excerpt), `${prefix.trim()}...`);
  });
  it('shortens longer previews at a whole word', () => {
    const excerpt = 'word '.repeat(100).trim();
    assert.equal(formatBlogExcerpt(excerpt), `${'word '.repeat(60).trim()}...`);
  });
  it('preserves short complete excerpts', () => {
    assert.equal(formatBlogExcerpt('A complete introduction.'), 'A complete introduction.');
  });
  it('does not cut a single oversized word in half', () => {
    assert.equal(formatBlogExcerpt('a'.repeat(300)), '...');
  });
});