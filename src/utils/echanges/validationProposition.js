import {getArticlesBloques} from "./echanges.js";
import {estAdmin} from "./donneesEchanges.js";

const MSG_AUCUN_DESTINATAIRE_CHOISI = "Veuillez sélectionner un destinataire pour l'échange.";
const MSG_AUCUN_ARTICLE_OFFERT = "Vous devez choisir au moins un article à offrir.";
const MSG_ARTICLE_OFFERT_BLOQUE = "Cet article est déjà offert dans une autre proposition. Veuillez en choisir un autre.";
const MSG_AUCUN_ARTICLE_DEMANDE = "Vous devez demander au moins un article.";
const MSG_PAS_DROIT_PROPOSITION = "Vous n'avez pas les autorisations nécessaires pour effectuer cette action.";
const MSG_DESTINATAIRE_ADMIN = "Les administrateurs ne participent pas aux échanges. Veuillez choisir un autre destinataire.";
const MSG_DESCRIPTION_OBLIGATOIRE = "Une description est obligatoire pour une contre-proposition.";
const MSG_AUCUN_ARTICLE_COMMUN = "Vous devez garder au moins un article de la proposition d'origine.";
const MSG_ARTICLES_INDISPONIBLES = "Un des articles de cette proposition n'est plus disponible. L'échange ne peut pas être accepté."

/**
 * Retourne le message d'erreur si le recepteur n a pas ete choisi,
 * ou null sinon
 * @param {object} proposition
 * @returns {string|null}
 */
const verifierDestinataireChoisi = (proposition) => (
    proposition.recepteurId === null ?
        MSG_AUCUN_DESTINATAIRE_CHOISI :
        null
);

/**
 * Retourne le message d'erreur si aucun article n'a ete offert dans la proposition,
 * ou null sinon
 * @param {object} proposition
 * @returns {string|null}
 */
const verifierArticleOffert = (proposition) => (
    proposition.itemsOfferts.length === 0 ?
        MSG_AUCUN_ARTICLE_OFFERT :
        null
);

/**
 * Indique si l'utilisateur a le droit demandé.
 * Un administrateur ne participe pas aux échanges : il n'a aucun droit ici.
 * @param {object|null} utilisateur utilisateur connecté (UsersDTO du serveur)
 * @param {string} droit "proposer", "contreProposer" ou "accepte"
 * @returns {boolean}
 */
export const aLeDroit = (utilisateur, droit) => (
    utilisateur?.role !== "admin" && utilisateur?.[droit] === true
);

/**
 * Retourne le message d'erreur si l'utilisateur n'a pas le droit demandé,
 * ou null sinon.
 * @param {object|null} utilisateur utilisateur connecté (UsersDTO du serveur)
 * @param {string} droit droit à vérifier ("proposer" ou "contreProposer")
 * @returns {string|null}
 */
const verifierDroitProposition = (utilisateur, droit) => (
    !aLeDroit(utilisateur, droit) ?
        MSG_PAS_DROIT_PROPOSITION :
        null
);

/**
 * Retourne le message d'erreur si aucun article n'est demande pour l'echange,
 * null sinon
 * @param {object} proposition
 * @returns {string|null}
 */
const verifierArticleDemande = (proposition) => (
    proposition.itemsDemandes.length === 0 ?
        MSG_AUCUN_ARTICLE_DEMANDE :
        null
);

/**
 * Retourne le message d'erreur si l'article offert est bloque pour cet utilisateur
 * ou null sinon.
 * Un article est bloqué s'il est offert dans une proposition envoyée par
 * l'utilisateur et encore en attente ou contre-proposée.
 * @param {object} proposition
 * @param {object[]} propositions liste actuelle de toutes les propositions
 * @param {string} utilisateurId id de l’utilisateur qui propose
 * @returns {string|null}
 */
const verifierArticleOffertBloque = (proposition, propositions, utilisateurId) => {
    const articlesBloques = getArticlesBloques(propositions, utilisateurId);
    const estBloque = proposition.itemsOfferts.some((id) => articlesBloques.includes(id));
    return estBloque ? MSG_ARTICLE_OFFERT_BLOQUE : null;
};

/**
 * Retourne le message d'erreur si le destinataire de l'echange est un administrateur,
 * ou null sinon.
 * @param {object} proposition
 * @returns {string|null}
 */
const verifierDestinataireAdmin = (proposition) => (
    estAdmin(proposition.recepteurId) ? MSG_DESTINATAIRE_ADMIN : null
)

/**
 * Retourne le message d'erreur si la description est vide ou ne contient que des espace
 * et null sinon
 * @param {object} proposition
 * @returns {string|null}
 */
const verifierDescription = (proposition) => (
    proposition.description.trim() === "" ? MSG_DESCRIPTION_OBLIGATOIRE : null
)

/**
 * Verifie si au moins un article de la proposition d'origine se retrouve dans la contre proposition
 * retourne null si oui
 * retourne le message d'erreur si aucun article n'est trouvé
 * @param {object} proposition
 * @param {object} originale
 * @returns {null|string}
 */
const verifierArticleCommun = (proposition, originale) => {
    const articlesOriginale = [...originale.itemsOfferts, ...originale.itemsDemandes];
    const articlesContre = [...proposition.itemsOfferts, ...proposition.itemsDemandes];
    return articlesContre.some((ct) => articlesOriginale.includes(ct)) ? null : MSG_AUCUN_ARTICLE_COMMUN;
}

/**
 * Indique si l'utilisateur possède encore tous les articles demandés.
 * Un utilisateur introuvable ne possède rien.
 * @param {object|undefined} utilisateur utilisateur dont on vérifie l'inventaire
 * @param {string[]} ids identifiants des articles à vérifier
 * @returns {boolean} true si chaque article est dans son inventaire
 */
const possedeTous = (utilisateur, ids) =>{
    const idsPossedes = (utilisateur?.items ?? []).map((article) => article.id);
    return ids.every((id) => idsPossedes.includes(id));
}

/**
 * Retourne le message d'erreur si un article de la proposition a changé
 * de propriétaire depuis son envoi, ou null sinon.
 * Les articles offerts doivent être chez le proposeur, et les articles
 * demandés chez le récepteur.
 * @param {object} proposition proposition à accepter
 * @param {object[]} utilisateurs liste actuelle de tous les utilisateurs
 * @returns {string|null}
 */
export const verifierArticlesDisponibles = (proposition, utilisateurs) =>{
    const proposeur = utilisateurs.find((u) => u.id === proposition.proposeurId);
    const recepteur = utilisateurs.find((u) => u.id === proposition.recepteurId);
    const disponibles = possedeTous(proposeur, proposition.itemsOfferts) && possedeTous(recepteur, proposition.itemsDemandes);
    return disponibles ? null : MSG_ARTICLES_INDISPONIBLES;
}

/**
 * Valide une proposition avant son envoi.
 * Chaque zone du formulaire est vérifiée; pour une même zone, seule la
 * première erreur trouvée est retenue.
 * @param {object} proposition proposition construite par le formulaire
 * (recepteurId, itemsOfferts, itemsDemandes)
 * @param {object[]} propositions liste actuelle de toutes les propositions
 * @param {object|null} utilisateur utilisateur connecté qui propose (UsersDTO du serveur)
 * @param {string} droit droit de l’utilisateur à créer une proposition
 * @returns {object} une clé par zone en erreur (destinataire, itemsOfferts,
 * itemsDemandes, droit) avec son message; objet vide si la proposition est valide
 */
export const validerProposition = (proposition, propositions, utilisateur, droit = "proposer") => {
    const erreurs = {};
    const erreurDestinataire = verifierDestinataireChoisi(proposition) ?? verifierDestinataireAdmin(proposition);
    if (erreurDestinataire) erreurs.destinataire = erreurDestinataire;
    const erreurOfferts = verifierArticleOffert(proposition) ?? verifierArticleOffertBloque(proposition, propositions, utilisateur?.uuid);
    if (erreurOfferts) erreurs.itemsOfferts = erreurOfferts;
    const erreurDemandes = verifierArticleDemande(proposition);
    if (erreurDemandes) erreurs.itemsDemandes = erreurDemandes;
    const erreurDroitsProposition = verifierDroitProposition(utilisateur, droit);
    if (erreurDroitsProposition) erreurs.droit = erreurDroitsProposition;
    return erreurs;
}

/**
 * Valide une contre-proposition avant son envoi.
 * Chaque zone du formulaire est vérifiée; pour une même zone, seule la
 * première erreur trouvée est retenue.
 * @param {object} proposition
 * @param {object} originale
 * @param {object[]} propositions
 * @param {object|null} utilisateur utilisateur connecté qui contre-propose (UsersDTO du serveur)
 * @returns {object} une clé par zone en erreur (description, article)
 * avec son message; objet vide si la proposition est valide
 */
export const validerContreProposition = (proposition, originale, propositions, utilisateur) => {
    const erreurs = validerProposition(proposition, propositions, utilisateur, "contreProposer");
    const erreurDescription = verifierDescription(proposition);
    if (erreurDescription) erreurs.description = erreurDescription;
    const erreurArticles = verifierArticleCommun(proposition, originale);
    if (erreurArticles) erreurs.articles = erreurArticles;
    return erreurs;
}