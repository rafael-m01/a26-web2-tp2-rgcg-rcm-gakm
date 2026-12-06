import {STATUT} from "./constantes.js";

/**
 * Message de notification affiché après chaque action du module d'échanges.
 * La clé est le mode du formulaire ou le nouveau statut de la proposition.
 * @readonly
 * @type {Object<string, {gravite: string, texte: function(string): string}>}
 */
export const MESSAGES_ALERTE = Object.freeze({
    creation: {
        gravite: "success",
        texte: (nom) => `Proposition envoyée à ${nom}.`
    },
    contre: {
        gravite: "success",
        texte: (nom) => `Contre-proposition envoyée à ${nom}.`
    },
    modification: {
        gravite: "success",
        texte: (nom) => `Proposition à ${nom} modifiée.`
    },
    [STATUT.ACCEPTE]: {
        gravite: "success",
        texte: (nom) => `Échange conclu avec ${nom}.`
    },
    [STATUT.REFUSE]: {
        gravite: "success",
        texte: (nom) => `Proposition de ${nom} refusée.`
    },
    [STATUT.ANNULE]: {
        gravite: "info",
        texte: (nom) => `Proposition à ${nom} annulée.`
    },
});

/**
 * Titre, texte et libellé du bouton de la fenêtre de confirmation
 * affichée avant d'accepter, de refuser ou d'annuler une proposition.
 * @readonly
 * @type {Object<string, {titre: string, texte: function(string): string, bouton: string, couleur: string}>}
 */
export const MESSAGES_CONFIRMATION = Object.freeze({
    [STATUT.ACCEPTE]: {
        titre: "Accepter la proposition ?",
        texte: (nom) => `Les articles seront échangés avec ${nom}. Cette action est définitive.`,
        bouton: "Accepter",
        couleur: "success"
    },
    [STATUT.REFUSE]: {
        titre: "Refuser la proposition ?",
        texte: (nom) => `La proposition de ${nom} sera refusée et ses articles redeviendront disponibles.`,
        bouton: "Refuser",
        couleur: "error"
    },
    [STATUT.ANNULE]: {
        titre: "Annuler la proposition ?",
        texte: (nom) => `Votre proposition à ${nom} sera retirée et vos articles redeviendront disponibles.`,
        bouton: "Annuler la proposition",
        couleur: "error"
    }
});