# Spécification fonctionnelle — Prise de rendez-vous en ligne des usagers

Projet **RDV-USAGERS**, **version 2** du 22 juin 2026. Cette version corrige les
défauts relevés lors de l'audit de spécification du 2 juin 2026 sur la version 1
(archivée en `docs/archives/specification-v1.md`). Le tableau de correction en
fin de document dit, défaut par défaut, ce qui a changé et pourquoi.

## Convention de traçabilité

Chaque exigence porte un identifiant `EXG-<numéro>`. Une exigence est couverte
lorsque son identifiant apparaît en mot entier dans le message d'un commit de
`main` ou le titre d'une pull request fusionnée.

## Glossaire

| Terme | Définition retenue |
|---|---|
| Créneau | Intervalle de 30 minutes rattaché à un guichet et à un motif de rendez-vous. |
| Guichet | Point d'accueil physique identifié, disposant d'un calendrier propre. |
| Motif | Nature de la démarche, qui détermine la durée et le guichet compétent. |
| Usager | Personne prenant rendez-vous, connectée ou non. |
| Créneau d'urgence | Créneau réservé, libéré le jour même à 8 h 00 et non réservable à l'avance. |
| No-show | Rendez-vous non honoré, constaté 15 minutes après l'heure prévue. |

## Exigences fonctionnelles

| Identifiant | Libellé | Testable | Cas limite |
|---|---|---|---|
| EXG-001 | L'usager choisit un motif de rendez-vous dans une liste fermée | oui | non |
| EXG-002 | L'usager voit les créneaux disponibles des 30 prochains jours pour ce motif | oui | oui |
| EXG-003 | L'usager réserve un créneau et reçoit une confirmation par courriel | oui | non |
| EXG-004 | L'usager annule son rendez-vous jusqu'à 2 heures avant l'heure prévue | oui | oui |
| EXG-005 | L'usager reçoit un rappel par SMS 24 heures avant le rendez-vous | oui | oui |
| EXG-006 | L'agent d'accueil crée un rendez-vous pour le compte d'un usager | oui | non |
| EXG-007 | L'agent bloque un créneau pour indisponibilité, avec un motif obligatoire | oui | non |
| EXG-008 | Un créneau annulé redevient réservable immédiatement | oui | oui |
| EXG-009 | Les créneaux d'urgence sont libérés le jour même à 8 h 00 | oui | oui |
| EXG-010 | Un no-show est constaté 15 minutes après l'heure prévue et tracé | oui | oui |
| EXG-011 | Le service consulte le taux d'occupation par guichet et par motif | oui | non |
| EXG-012 | Un usager ne peut détenir plus de 2 rendez-vous actifs simultanément | oui | oui |

## Cas limites explicités

- **EXG-002** — Un motif sans aucun créneau ouvert affiche un message qui le dit
  et propose un rappel par le service ; il n'affiche pas une liste vide muette.
- **EXG-004** — Une annulation demandée à moins de 2 heures est refusée avec le
  délai restant affiché. Le rendez-vous reste actif, il n'est pas mis en attente.
- **EXG-005** — Sans numéro de téléphone mobile, aucun SMS n'est envoyé et un
  courriel de rappel le remplace. L'absence de mobile n'empêche pas la réservation.
- **EXG-008** — Un créneau annulé moins de 2 heures avant son heure n'est pas
  remis en ligne : le délai de trajet le rendrait inutilisable.
- **EXG-009** — Si le 8 h 00 tombe un jour de fermeture du guichet, les créneaux
  d'urgence de ce jour ne sont pas ouverts et sont reportés au jour ouvré suivant.
- **EXG-010** — Un rendez-vous honoré en retard de plus de 15 minutes reste un
  no-show au sens de la mesure, mais l'agent peut le requalifier avec un motif.
- **EXG-012** — Le plafond de 2 rendez-vous actifs se compte tous motifs
  confondus ; un rendez-vous annulé ou passé ne compte plus.

## Exigences non fonctionnelles

| Identifiant | Libellé | Seuil mesurable |
|---|---|---|
| EXG-013 | L'affichage des créneaux d'un motif reste sous 1,5 seconde au 95e centile | 1 500 ms, P95 |
| EXG-014 | Le parcours de réservation est conforme au RGAA niveau AA | Grille RGAA 4.1, 0 non-conformité bloquante |

## Ce que la version 2 corrige

| Défaut relevé en v1 | Correction apportée en v2 |
|---|---|
| « L'usager peut annuler son rendez-vous » — délai non précisé | EXG-004 fixe le délai à 2 heures et traite le cas sous le délai |
| « Le système doit être réactif » — non vérifiable | EXG-013 remplace l'énoncé par un seuil de 1 500 ms au P95 |
| « Créneau » et « plage » employés indifféremment | Glossaire : un seul terme, « créneau », défini |
| Aucun cas limite documenté | Sept cas limites explicités en section dédiée |
| Absence de règle sur le nombre de rendez-vous simultanés | EXG-012 fixe un plafond de 2, tous motifs confondus |
| « Les créneaux d'urgence sont gérés à part » — sans règle | EXG-009 fixe l'heure de libération et le cas du jour fermé |
| Accessibilité mentionnée sans niveau ni référentiel | EXG-014 cite le RGAA 4.1 niveau AA et son critère de sortie |

## Périmètre

Le périmètre est **gelé** à ces quatorze exigences depuis le 22 juin 2026. Toute
exigence ajoutée après cette date dégrade le critère de stabilité du périmètre.
