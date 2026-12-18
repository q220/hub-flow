import { test } from 'node:test';
import assert from 'node:assert/strict';
import { clientVersionName } from './constants.js';

test('clientVersionName names the protocols ViaVersion 5.13 knows', () => {
  assert.equal(clientVersionName(776), '26.2');
  assert.equal(clientVersionName(777), '26.3');
  assert.equal(clientVersionName(778), '26.4');
  assert.equal(clientVersionName(779), '26.4.1');
});

test('clientVersionName falls back to the number, or "older" below the table', () => {
  assert.equal(clientVersionName(780), 'Protocol 780');
  assert.equal(clientVersionName(761), 'Older than 1.19.4');
});
