import {CONTEXTE, FILTRE_TOUS, STATUT} from "./constantes.js"

/**
 * Indique si la proposition correspond au filtre de statut choisi.
 * @param {object} proposition
 * @param {string} filtre une valeur de STATUT, ou FILTRE_TOUS
 * @returns {boolean}
 */
export const correspondStatut = (proposition, filtre) =>
    filtre === FILTRE_TOUS || proposition.statut === filtre;

/**
 * retourne le contexte d'un utilisateur donne dans une proposition
 * @param proposition
 * @param utilisateurId
 * @returns {string}
 */
export const contexteDe = (proposition, utilisateurId) => (
    utilisateurId === proposition.proposeurId ? CONTEXTE.ENVOYE : CONTEXTE.RECU
)

/**
 * Retourne les articles bloqués d'un utilisateur : ceux qu'il offre dans
 * une proposition qu'il a envoyée, encore en attente ou contre-proposée.
 * @param {object[]} listPropositions liste de toutes les propositions
 * @param {string} utilisateurId identifiant de l'utilisateur
 * @returns {string[]} identifiants des articles bloqués
 */
export const getArticlesBloques = (listPropositions, utilisateurId) => {
    const propositions = listPropositions.filter((p) => p.proposeurId === utilisateurId && (p.statut === STATUT.EN_ATTENTE || p.statut === STATUT.CONTRE_PROPOSITION));
    return propositions.flatMap((proposition) => proposition.itemsOfferts);
}

/**
 * Retourne le point de vue d'un utilisateur sur une proposition :
 * ENVOYE s'il en est le proposeur, RECU sinon.
 * @param {object} proposition
 * @param {string} utilisateurId identifiant de l'utilisateur
 * @returns {string} une valeur de CONTEXTE
 */
export const adapterPointDeVue = (proposition, contexte) => (
    contexte === CONTEXTE.ENVOYE ? {
            itemsDonnes: proposition.itemsOfferts,
            itemsRecus: proposition.itemsDemandes,
            balance: proposition.balance
        }
        : {itemsDonnes: proposition.itemsDemandes, itemsRecus: proposition.itemsOfferts, balance: -proposition.balance}
)

/**
 * Valeurs de départ du formulaire pour chaque mode.
 * Chaque entrée reçoit la proposition source et retourne l'état initial du formulaire.
 */
const DEPARTS = {
    creation: () => ({itemsOfferts: [], itemsDemandes: [], destinataireId: null, description: ""}),
    contre: (source) => ({
        itemsOfferts: source.itemsDemandes,
        itemsDemandes: source.itemsOfferts,
        destinataireId: source.proposeurId,
        description: ""
    }),
    modification: (source) => ({
        itemsOfferts: source.itemsOfferts,
        itemsDemandes: source.itemsDemandes,
        destinataireId: source.recepteurId,
        description: source.description ?? ""
    })
};

/**
 * Calcule les valeurs de départ du formulaire selon son mode.
 * - creation : formulaire vide;
 * - contre : articles de la source inversés (ce que l'autre demandait, on l'offre),
 *   destinataire = proposeur de la source, description vide;
 * - modification : articles et description de la source, destinataire = récepteur de la source.
 * Un mode inconnu est traité comme une création.
 * @param {'creation'|'contre'|'modification'} mode mode d'ouverture du formulaire
 * @param {object|null} source proposition de départ, null en création
 * @returns {{itemsOfferts: string[], itemsDemandes: string[], destinataireId: string|null, description: string}}
 */
export const valeursDeDepart = (mode, source) => (DEPARTS[mode] ?? DEPARTS.creation)(source);

/**
 * retourne l’id de l’autre personne de l’échange, vue par l’utilisateur courant
 * le proposeur dans Reçu, le récepteur dans Envoyé
 * @param {object} proposition
 * @param {string} contexte
 * @returns {string}
 */
export const getAutrePartieId = (proposition, contexte) => contexte === CONTEXTE.RECU ? proposition.proposeurId : proposition.recepteurId;

/**
 * Type d'activité enregistré pour chaque action du module d'échanges,
 * selon le mode du formulaire ou le nouveau statut d'une proposition.
 * Utilisé par le journal d'audit de l'administration (AuditLog).
 */
export const TYPES_ACTIVITE = {
    creation: "proposition", contre: "contre-proposition", modification: "modification",
    [STATUT.ACCEPTE]: "acceptation", [STATUT.REFUSE]: "refus", [STATUT.ANNULE]: "annulation"
};

/**
 * Ajoute l’id à la liste s’il n’y est pas, le retire sinon
 * ne modifie pas la liste recue
 * @param {string[]} liste
 * @param {string} id
 * @returns {string[]}
 */
export const basculerSelection = (liste, id) =>(
    liste.includes(id) ? liste.filter(i => i !== id) : [...liste, id]
)

/**
 * Retourne la couleur MUI de la cote : verte si positive,
 * rouge si négative, neutre si nulle.
 * @param {number} cote cote de l'utilisateur
 * @returns {string} couleur MUI
 */
export const couleurCote = (cote) => {
    if (cote > 0) return "success";
    if (cote < 0) return "error";
    return "default";
};

/**
 * Formate une balance pour l'affichage, avec un + si elle est positive.
 * @param {number} balance balance à afficher
 * @returns {string} par exemple « +35 unités » ou « -12 unités »
 */
export const formaterBalance = (balance) => `${balance > 0 ? "+" : ""}${balance} unités`;
