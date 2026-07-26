const test = require('node:test');
const assert = require('node:assert');
const { annuler } = require('../src/reservation/annulation');

test('EXG-004 — l’annulation est refusée sous 2 heures, avec le délai restant', () => {
  const r = annuler({ debut: '2026-07-01T10:00:00Z' }, new Date('2026-07-01T09:00:00Z'));
  assert.strictEqual(r.annule, false);
  assert.strictEqual(r.motif, 'delai-depasse');
  assert.strictEqual(r.minutesRestantes, 60);
});

test('EXG-004 et EXG-008 — au-delà du délai, le créneau redevient réservable', () => {
  const r = annuler({ debut: '2026-07-01T18:00:00Z', reserve: true }, new Date('2026-07-01T09:00:00Z'));
  assert.strictEqual(r.annule, true);
  assert.strictEqual(r.creneau.reserve, false);
});
