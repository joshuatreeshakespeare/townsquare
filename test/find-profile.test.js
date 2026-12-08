import { test } from 'node:test';
import assert from 'node:assert/strict';
import { findProfile } from '../js/lib/find-profile.js';

const mercutio = { name: 'Mercutio', url: '/profiles/mercutio/' };
const benvolio = { name: 'Benvolio', url: '/profiles/benvolio/' };

test('finds a profile by part of its name', () => {
  assert.equal(findProfile('merc', [benvolio, mercutio]), mercutio);
});

test('finds a profile whatever the query case', () => {
  assert.equal(findProfile('BENVOLIO', [benvolio, mercutio]), benvolio);
});

test('finds a profile despite spaces around the query', () => {
  assert.equal(findProfile('  merc  ', [benvolio, mercutio]), mercutio);
});

test('finds nothing when no name matches', () => {
  assert.equal(findProfile('tybalt', [benvolio, mercutio]), undefined);
});
