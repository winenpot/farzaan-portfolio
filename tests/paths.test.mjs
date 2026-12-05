import test from 'node:test';
import assert from 'node:assert/strict';
import { deployment, publicPath } from '../src/lib/paths.mjs';

test('personal Pages fork uses the domain root', () => {
  assert.deepEqual(deployment('https://farzan.github.io/'), {
    site: 'https://farzan.github.io', base: '/',
  });
  assert.equal(publicPath('cv/Faarzan-CV-1405.pdf', '/'), '/cv/Faarzan-CV-1405.pdf');
});

test('starter Pages project keeps every static link under its repo path', () => {
  assert.deepEqual(deployment('https://winenpot.github.io/farzaan-portfolio/'), {
    site: 'https://winenpot.github.io', base: '/farzaan-portfolio/',
  });
  assert.equal(publicPath('/work/', '/farzaan-portfolio/'), '/farzaan-portfolio/work/');
  assert.equal(publicPath('cv/Faarzan-CV-1405.pdf', '/farzaan-portfolio/'), '/farzaan-portfolio/cv/Faarzan-CV-1405.pdf');
});

test('invalid URL fails rather than silently publishing to the wrong host', () => {
  assert.throws(() => deployment('not a URL'), TypeError);
  assert.throws(() => deployment('https://user:pass@example.com/'), TypeError);
  assert.throws(() => publicPath('https://other.example/x', '/'), TypeError);
});
