// EXG-007 — blocage d'un créneau pour indisponibilité, motif obligatoire.
'use strict';

function bloquerCreneau(creneau, { motif, agent }) {
  if (!motif || motif.trim().length === 0) {
    throw new Error('Le blocage d’un créneau exige un motif.');
  }
  return { ...creneau, bloque: true, motifBlocage: motif, bloquePar: agent };
}

module.exports = { bloquerCreneau };
