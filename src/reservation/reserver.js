// EXG-003 — réservation d'un créneau et confirmation par courriel.
// EXG-006 — création d'un rendez-vous par un agent pour le compte d'un usager.
'use strict';

function reserver(creneau, usager, { pourLeCompteDe = null } = {}) {
  if (creneau.reserve) throw new Error('Créneau déjà réservé.');
  if (creneau.bloque) throw new Error('Créneau bloqué.');
  return {
    ...creneau,
    reserve: true,
    usager: pourLeCompteDe ?? usager,
    creePar: pourLeCompteDe ? usager : null,
    confirmation: { canal: 'courriel', destinataire: (pourLeCompteDe ?? usager).email },
  };
}

module.exports = { reserver };
