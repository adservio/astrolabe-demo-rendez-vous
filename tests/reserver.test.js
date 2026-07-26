const test = require('node:test');
const assert = require('node:assert');
const { reserver } = require('../src/reservation/reserver');

test('EXG-003 — la réservation produit une confirmation par courriel', () => {
  const r = reserver({ id: 'c1', reserve: false, bloque: false }, { email: 'u@ex.fr' });
  assert.strictEqual(r.confirmation.canal, 'courriel');
});

test('EXG-006 — un agent réserve pour le compte d’un usager', () => {
  const r = reserver({ id: 'c1', reserve: false, bloque: false }, { email: 'agent@ccas.fr' }, { pourLeCompteDe: { email: 'u@ex.fr' } });
  assert.strictEqual(r.usager.email, 'u@ex.fr');
  assert.strictEqual(r.creePar.email, 'agent@ccas.fr');
});
