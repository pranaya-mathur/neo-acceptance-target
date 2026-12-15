import assert from 'node:assert/strict';
import test from 'node:test';
import { formatDisplayName, isActive } from '../src/users.js';

test('formatDisplayName trims whitespace', () => {
  assert.equal(formatDisplayName('  Ada  '), 'Ada');
});

test('isActive defaults true', () => {
  assert.equal(isActive({ name: 'Ada' }), true);
  assert.equal(isActive({ name: 'Ada', active: false }), false);
});
