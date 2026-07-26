const test = require('node:test');
const assert = require('node:assert');
const { canalDeRappel, planifierRappel } = require('../src/rappels/sms');

test('EXG-005 — sans mobile, le rappel bascule sur le courriel', () => {
  assert.strictEqual(canalDeRappel({ email: 'a@b.fr' }), 'courriel');
  assert.strictEqual(canalDeRappel({ mobile: '0600000000' }), 'sms');
});

test('EXG-005 — le rappel est planifié 24 h avant', () => {
  const r = planifierRappel({ debut: '2026-07-02T10:00:00Z' }, { mobile: '0600000000' });
  assert.strictEqual(new Date(r.echeance).toISOString(), '2026-07-01T10:00:00.000Z');
});
