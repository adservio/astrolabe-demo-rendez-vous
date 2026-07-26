// EXG-005 — rappel SMS 24 h avant, repli courriel sans numéro mobile.
'use strict';

function canalDeRappel(usager) {
  return usager.mobile ? 'sms' : 'courriel';
}

function planifierRappel(rendezVous, usager) {
  const echeance = new Date(rendezVous.debut).getTime() - 24 * 60 * 60 * 1000;
  return { echeance, canal: canalDeRappel(usager), destinataire: usager.mobile ?? usager.email };
}

module.exports = { planifierRappel, canalDeRappel };
