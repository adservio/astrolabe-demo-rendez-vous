const test = require('node:test');
const assert = require('node:assert');
const { creneauxDisponibles } = require('../src/creneaux/disponibilites');

const AUJ = new Date('2026-07-01T08:00:00Z');
const CRENEAUX = [
  { id: 'c1', motif: 'aide-sociale', debut: '2026-07-02T09:00:00Z', reserve: false, bloque: false },
  { id: 'c2', motif: 'aide-sociale', debut: '2026-07-03T09:00:00Z', reserve: true, bloque: false },
  { id: 'c3', motif: 'domiciliation', debut: '2026-07-04T09:00:00Z', reserve: false, bloque: false },
  { id: 'c4', motif: 'aide-sociale', debut: '2026-09-01T09:00:00Z', reserve: false, bloque: false },
];

test('EXG-002 — seuls les créneaux libres du motif et de l’horizon sont rendus', () => {
  const r = creneauxDisponibles(CRENEAUX, 'aide-sociale', AUJ);
  assert.deepStrictEqual(r.map((c) => c.id), ['c1']);
});

test('EXG-002 — un motif sans créneau rend une liste vide', () => {
  assert.strictEqual(creneauxDisponibles(CRENEAUX, 'inconnu', AUJ).length, 0);
});
