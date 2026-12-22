import { test } from 'node:test';
import assert from 'node:assert/strict';
import { pathToSiteRoot } from '../js/lib/path-to-site-root.js';

test('a Profile page reaches the site root two folders up', () => {
  assert.equal(pathToSiteRoot('/profiles/mercutio/'), '../../');
});

test('a Business page reaches the site root two folders up', () => {
  assert.equal(pathToSiteRoot('/businesses/montagues-auto-repair/'), '../../');
});

test('an Event page reaches the site root two folders up', () => {
  assert.equal(pathToSiteRoot('/events/capulet-party/'), '../../');
});

test('the Landing page is the site root', () => {
  assert.equal(pathToSiteRoot('/'), './');
});
