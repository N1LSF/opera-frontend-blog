import test from 'node:test';
import assert from 'node:assert/strict';

import { articleImageUrl } from '../src/lib/sanity.js';

const source = {
  asset: {
    _ref: 'image-ad2f442e926825aa97e9a1aa0deefc2b710355b3-250x223-jpg',
  },
};

test('article covers and inline illustrations keep original proportions', () => {
  const coverUrl = new URL(articleImageUrl(source, 1200));
  const inlineUrl = new URL(articleImageUrl(source, 960));

  assert.equal(coverUrl.searchParams.get('w'), '1200');
  assert.equal(coverUrl.searchParams.get('h'), null);
  assert.equal(inlineUrl.searchParams.get('w'), '960');
  assert.equal(inlineUrl.searchParams.get('h'), null);

  for (const url of [coverUrl, inlineUrl]) {
    assert.equal(url.searchParams.get('auto'), 'format');
  }
});

test('aspect ratio crops only when one is requested', () => {
  const cardUrl = new URL(articleImageUrl(source, 560, 4 / 3));

  assert.equal(cardUrl.searchParams.get('w'), '560');
  assert.equal(cardUrl.searchParams.get('h'), '420');
  assert.equal(cardUrl.searchParams.get('fit'), 'crop');
});
