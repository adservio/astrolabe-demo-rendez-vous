// EXG-004 — annulation jusqu'à 2 heures avant l'heure prévue.
// EXG-008 — un créneau annulé redevient réservable, sauf sous le délai de 2 h.
'use strict';

const DELAI_ANNULATION_MS = 2 * 60 * 60 * 1000;

function annuler(rendezVous, maintenant) {
  const restant = new Date(rendezVous.debut).getTime() - maintenant.getTime();
  if (restant < DELAI_ANNULATION_MS) {
    return {
      annule: false,
      motif: 'delai-depasse',
      minutesRestantes: Math.max(0, Math.round(restant / 60000)),
      rendezVous,
    };
  }
  // Le créneau redevient réservable (EXG-008), la borne des 2 h étant déjà
  // garantie par le refus ci-dessus.
  return {
    annule: true,
    creneau: { ...rendezVous, reserve: false, usager: null, confirmation: null },
  };
}

module.exports = { annuler, DELAI_ANNULATION_MS };
