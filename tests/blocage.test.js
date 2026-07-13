const test = require('node:test');
const assert = require('node:assert');
const { bloquerCreneau } = require('../src/creneaux/blocage');

test('EXG-007 — un blocage sans motif est refusé', () => {
  assert.throws(() => bloquerCreneau({ id: 'c1' }, { motif: '  ', agent: 'ag-1' }));
});
