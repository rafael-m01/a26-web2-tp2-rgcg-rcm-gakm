import {v4 as uuidv4} from 'uuid';
import {CONTEXTE, FILTRE_TOUS, STATUT} from "./constantes.js"

/**
 * Change le statut d'une proposition dans la liste.
 * Ne modifie pas la liste reçue : retourne une nouvelle liste où seule
 * la proposition visée est remplacée par une copie portant le nouveau statut.
 * @param {string} id identifiant de la proposition à modifier
 * @param {string} nouveauStatut une valeur de STATUT
 * @param {object[]} oldListProposition liste actuelle des propositions
 * @returns {object[]} nouvelle liste des propositions
 */
export const changerStatut = (id, nouveauStatut, oldListProposition) =>
    oldListProposition.map((proposition) =>
        proposition.id === id
            ? {...proposition, statut: nouveauStatut}
            : proposition);

/**
 * Indique si la proposition correspond au filtre de statut choisi.
 * @param {object} proposition
 * @param {string} filtre une valeur de STATUT, ou FILTRE_TOUS
 * @returns {boolean}
 */
export const correspondStatut = (proposition, filtre) =>
    filtre === FILTRE_TOUS || proposition.statut === filtre;

/**
 * Génère un identifiant unique pour une nouvelle proposition.
 * @returns {string} identifiant UUID
 */
function genererId() {
    return uuidv4();
}

/**
 * Ajoute une nouvelle proposition en tête de la liste, avec le statut
 * en attente et l'utilisateur courant comme proposeur.
 * Ne modifie pas la liste reçue.
 * @param {object[]} listPropositions liste actuelle des propositions
 * @param {object} newProposition proposition construite par le formulaire
 * @param {string} proposeurId
 * @returns {object[]} nouvelle liste des propositions
 */
export const ajouterProposition = (listPropositions, newProposition, proposeurId) => {
    return [{
        ...newProposition,
        statut: STATUT.EN_ATTENTE,
        proposeurId: proposeurId,
        id: genererId()
    }, ...listPropositions];
}

/**
 * Retourne les propositions d'un utilisateur (proposeur ou récepteur)
 * dont le statut correspond au statut demandé.
 * @param {object[]} listePropositions liste de toutes les propositions
 * @param {string} utilisateurId identifiant de l'utilisateur
 * @param {string} statut une valeur de STATUT
 * @returns {object[]} propositions correspondantes
 */
export const getPropositionsStatut = (listePropositions, utilisateurId, statut) => (
    listePropositions.filter((p) => (p.proposeurId === utilisateurId || p.recepteurId === utilisateurId) && p.statut === statut)
)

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
 * Calcule la cote d'un utilisateur : somme des balances de ses
 * propositions acceptées, chacune vue de son point de vue.
 * @param {object[]} listePropositions liste de toutes les propositions
 * @param {string} utilisateurId identifiant de l'utilisateur
 * @returns {number} cote de l'utilisateur
 */
export const calculerCote = (listePropositions, utilisateurId) => {
    const acceptees = getPropositionsStatut(listePropositions, utilisateurId, STATUT.ACCEPTE);
    const tournees = acceptees.map((p) => adapterPointDeVue(p, contexteDe(p, utilisateurId)));
    return tournees.reduce((somme, p) => somme + p.balance, 0);
}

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
 * Ajoute une contre-proposition en tête de la liste et passe la
 * proposition d'origine au statut contre-proposée.
 * Les rôles sont inversés : le récepteur de l'originale devient le proposeur.
 * Ne modifie pas la liste reçue.
 * @param {object[]} listPropositions liste actuelle des propositions
 * @param {object} originale proposition à laquelle on répond
 * @param {object} contreProposition proposition construite par le formulaire
 * @returns {object[]} nouvelle liste des propositions
 */
export const ajouterContreProposition = (listPropositions, originale, contreProposition) => {
    const nouvelleProposition = {
        ...contreProposition,
        statut: STATUT.EN_ATTENTE,
        proposeurId: originale.recepteurId,
        recepteurId: originale.proposeurId,
        propositionOrigineId: originale.id,
        id: genererId()
    }
    const listeMiseAJour = changerStatut(originale.id, STATUT.CONTRE_PROPOSITION, listPropositions);
    return [nouvelleProposition, ...listeMiseAJour];
}

/**
 * Remplace les champs modifiés d'une proposition dans la liste.
 * Ne modifie pas la liste reçue : retourne une nouvelle liste où seule la
 * proposition visée est remplacée par une copie fusionnée avec les modifications.
 * @param {object[]} listPropositions liste actuelle des propositions
 * @param {number} id identifiant de la proposition à modifier
 * @param {object} modifications champs à remplacer (itemsOfferts, itemsDemandes, description, balance)
 * @returns {object[]} nouvelle liste des propositions
 */
export const modifierProposition = (listPropositions, id, modifications) =>
    listPropositions.map((proposition) =>
        proposition.id === id
            ? {...proposition, ...modifications}
            : proposition);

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
 * @returns {{itemsOfferts: number[], itemsDemandes: number[], destinataireId: number|null, description: string}}
 */
export const valeursDeDepart = (mode, source) => (DEPARTS[mode] ?? DEPARTS.creation)(source);

/**
 * Enregistre le résultat du formulaire dans la liste selon le mode :
 * ajoute une contre-proposition, modifie une proposition existante,
 * ou ajoute une nouvelle proposition.
 * @param listPropositions
 * @param mode
 * @param source
 * @param nouvelle
 * @param {string} proposeurId
 * @returns {[*,...*]|Object[]}
 */
export const enregistrerFormulaire = (listPropositions, mode, source, nouvelle, proposeurId) => {
    if (mode === 'contre') return ajouterContreProposition(listPropositions, source, nouvelle);
    if (mode === 'modification') return modifierProposition(listPropositions, source.id, nouvelle);
    return ajouterProposition(listPropositions, nouvelle, proposeurId)
}

/**
 * retourne l’id de l’autre personne de l’échange, vue par l’utilisateur courant
 * le proposeur dans Reçu, le récepteur dans Envoyé
 * @param {object} proposition
 * @param {string} contexte
 * @returns {number}
 */
export const getAutrePartieId = (proposition, contexte) => contexte === CONTEXTE.RECU ? proposition.proposeurId : proposition.recepteurId;

/**
 * Type d'activité enregistré pour chaque action du module d'échanges,
 * selon le mode du formulaire ou le nouveau statut d'une proposition.
 */
export const TYPES_ACTIVITE = {
    creation: "proposition", contre: "contre-proposition", modification: "modification",
    [STATUT.ACCEPTE]: "acceptation", [STATUT.REFUSE]: "refus", [STATUT.ANNULE]: "annulation"
};

/**
 * Retourne les articles dont l'identifiant figure dans ids.
 * @param {object[]} items articles d'un utilisateur
 * @param {string[]} ids identifiants à garder
 * @returns {object[]} articles retenus
 */
export const choisirArticles = (items, ids) => (
    items.filter((item) => ids.includes(item.id))
)

/**
 * Retourne les articles dont l'identifiant ne figure pas dans ids.
 * @param {object[]} items articles d'un utilisateur
 * @param {string[]} ids identifiants à retirer
 * @returns {object[]} articles restants
 */
export const retirerArticles = (items, ids) => (
    items.filter((item) => !ids.includes(item.id))
)

/**
 * Retourne une copie de l'utilisateur dont l'inventaire a été mis à jour pour un échange.
 * On retire de ses articles ceux dont l'id part (tableau vide s'il n'a aucun article),
 * puis on ajoute les articles qui arrivent. Les deux tableaux sont décomposés (spread)
 * pour obtenir une seule liste d'articles, et non un tableau de tableaux.
 * L'utilisateur reçu n'est pas modifié.
 * @param {object} utilisateur utilisateur dont l'inventaire change
 * @param {string[]} idsQuiPartent ids des articles qu'il donne
 * @param {object[]} articlesQuiArrivent articles complets qu'il reçoit
 * @returns {object} copie de l'utilisateur avec son nouvel inventaire
 */
export const echangerArticles = (utilisateur, idsQuiPartent, articlesQuiArrivent) => ({
    ...utilisateur,
    items: [...retirerArticles(utilisateur.items ?? [], idsQuiPartent), ...articlesQuiArrivent]
});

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
 * Retourne une nouvelle liste d'utilisateurs où les articles de la
 * proposition ont changé de propriétaire, sans modifier la liste reçue.
 * @param {object[]} utilisateurs liste de tous les utilisateurs
 * @param {object} proposition proposition acceptée
 * @returns {object[]} nouvelle liste des utilisateurs
 */
export const transfererArticles = (utilisateurs, proposition) => {
    const proposeur = utilisateurs.find((u) => u.id === proposition.proposeurId);
    const recepteur = utilisateurs.find((u) => u.id === proposition.recepteurId);
    const offerts = choisirArticles(proposeur.items ?? [], proposition.itemsOfferts);
    const demandes = choisirArticles(recepteur.items ?? [], proposition.itemsDemandes);
    return utilisateurs.map((utilisateur) => {
        if (utilisateur.id === proposeur.id) return echangerArticles(utilisateur, proposition.itemsOfferts, demandes);
        if (utilisateur.id === recepteur.id) return echangerArticles(utilisateur, proposition.itemsDemandes, offerts);
        return utilisateur;
    })
}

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
