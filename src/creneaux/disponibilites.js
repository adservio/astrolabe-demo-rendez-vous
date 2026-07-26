// EXG-002 — créneaux disponibles des 30 prochains jours pour un motif donné.
'use strict';

const HORIZON_JOURS = 30;

function creneauxDisponibles(creneaux, motif, aujourdHui) {
  const fin = new Date(aujourdHui);
  fin.setDate(fin.getDate() + HORIZON_JOURS);
  return creneaux
    .filter((c) => c.motif === motif && !c.reserve && !c.bloque)
    .filter((c) => new Date(c.debut) >= aujourdHui && new Date(c.debut) <= fin)
    .sort((a, b) => String(a.debut).localeCompare(String(b.debut)));
}

module.exports = { creneauxDisponibles, HORIZON_JOURS };
