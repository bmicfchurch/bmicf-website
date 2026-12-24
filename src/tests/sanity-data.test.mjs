import assert from 'node:assert/strict';
import {test} from 'node:test';
import {fetchPublished} from '../sanity/lib/fetch-published.ts';
import {currentAnnouncement, groupEvents} from '../sanity/lib/filters.ts';

test('a failed CMS request returns the safe fallback without logging the error', async () => {
  const original = console.error;
  const messages = [];
  console.error = (message) => messages.push(message);
  try {
    const result = await fetchPublished('siteSettings', 'query', null, async () => {throw new Error('private request details')});
    assert.equal(result, null);
    assert.deepEqual(messages, ['[cms] siteSettings: request failed']);
  } finally {
    console.error = original;
  }
});

test('empty CMS collections stay empty', async () => {
  const original = console.info;
  console.info = () => {};
  try {
    assert.deepEqual(await fetchPublished('events', 'query', [], async () => []), []);
  } finally {
    console.info = original;
  }
});

test('event and announcement filters respect dates and optional fields', () => {
  const now = new Date('2026-12-24T12:00:00Z');
  const groups = groupEvents([
    {_id: 'past', title: 'Past', classification: 'upcoming', startAt: '2026-12-23T12:00:00Z'},
    {_id: 'future', title: 'Future', classification: 'upcoming', startAt: '2026-12-25T12:00:00Z', featured: true},
    {_id: 'annual', title: 'Annual', classification: 'annual'},
  ], now);
  assert.deepEqual(groups.upcoming.map(({_id}) => _id), ['future']);
  assert.deepEqual(groups.annual.map(({_id}) => _id), ['annual']);
  assert.equal(groups.featured?._id, 'future');
  assert.equal(currentAnnouncement([
    {_id: 'expired', message: 'Old', active: true, expiresAt: '2026-12-24T11:00:00Z'},
    {_id: 'future', message: 'Later', active: true, startsAt: '2026-12-24T13:00:00Z'},
    {_id: 'live', message: 'Now', active: true},
  ], now)?._id, 'live');
  assert.equal(currentAnnouncement([], now), null);
});
