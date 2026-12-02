/**
 * Statuts possibles d'une proposition, tels que renvoyés par le serveur (StatutProposition).
 * Utilisés partout où un statut est comparé ou assigné.
 * @readonly
 * @enum {string}
 */
export const STATUT = Object.freeze({
    EN_ATTENTE: 'EN_ATTENTE',
    ACCEPTE: 'ACCEPTEE',
    REFUSE: 'REFUSEE',
    CONTRE_PROPOSITION: 'CONTRE_PROPOSEE',
    ANNULE: 'ANNULEE'
});

export const FILTRE_TOUS = "TOUS";

/**
 * Point de vue de l'utilisateur sur une proposition :
 * RECU s'il en est le récepteur, ENVOYE s'il en est le proposeur.
 * @readonly
 * @enum {string}
 */
export const CONTEXTE = Object.freeze({
    RECU: 'recu',
    ENVOYE: 'envoye'
})

/**
 * Palette de couleurs du module d'échanges.
 * @readonly
 * @enum {string}
 */
export const COULEUR = Object.freeze({
    TURQUOISE:'#14B8A6',
    VIOLET: '#7C3AED',
    BLEU_ROYAL:'#2563EB',
    VIOLET_FONCE: '#5b21b6',
    FOND_TURQUOISE: '#F0FDFA',
    FOND_VIOLET: '#F5F3FF'
})

/**
 * Libellé et couleur MUI de la pastille affichée pour chaque statut.
 * @readonly
 * @type {Object<string, {libelle: string, couleur: string}>}
 */
export const AFFICHAGE_STATUT = Object.freeze({
    [STATUT.EN_ATTENTE]: {libelle:"En attente", couleur:"default"},
    [STATUT.ACCEPTE]: {libelle:"Acceptée", couleur:"success"},
    [STATUT.REFUSE]:{libelle:"Refusée", couleur:"error"},
    [STATUT.CONTRE_PROPOSITION]:{libelle:"Contre-proposée", couleur:"warning"},
    [STATUT.ANNULE]:{libelle:"Annulée", couleur:"default"}
})

