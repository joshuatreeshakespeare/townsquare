import { test } from 'node:test';
import assert from 'node:assert/strict';
import { searchDestination } from '../js/lib/search-destination.js';

const profiles = [
  { name: 'Romeo Montague', url: '/profiles/romeo-montague/' },
  { name: 'Mercutio', url: '/profiles/mercutio/' }
];

test('goes to the matching profile', () => {
  assert.equal(searchDestination('merc', profiles, 'romeoandjuliet.joshuatreeshakespeare.org'), '/profiles/mercutio/');
});

test('goes nowhere when no name matches', () => {
  assert.equal(searchDestination('tybalt', profiles, 'romeoandjuliet.joshuatreeshakespeare.org'), undefined);
});

test('goes under /townsquare on a github.io address', () => {
  assert.equal(searchDestination('merc', profiles, 'joshuatreeshakespeare.github.io'), '/townsquare/profiles/mercutio/');
});

test('goes nowhere for a blank query', () => {
  assert.equal(searchDestination('', profiles, 'romeoandjuliet.joshuatreeshakespeare.org'), undefined);
});

test('goes nowhere for a query of only spaces', () => {
  assert.equal(searchDestination('   ', profiles, 'romeoandjuliet.joshuatreeshakespeare.org'), undefined);
});
