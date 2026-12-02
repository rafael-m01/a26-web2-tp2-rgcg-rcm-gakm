import {contexteDe, getAutrePartieId} from "./echanges.js";
import {articleDuCache, articlesDuCacheDe, utilisateurDuCache, utilisateursDuCache} from "./apiEchanges.js";

/**
 * Retrouve un utilisateur du serveur à partir de son uuid.
 * @param {string} id uuid serveur
 * @returns {object|null} l'utilisateur, ou null s'il est introuvable
 */
export function getUtilisateur(id) {
    return utilisateurDuCache(id) ?? null;
}

/**
 * Détails lisibles d'une activité d'échange pour le journal d'audit :
 * le nom de l'autre partie, sans identifiant technique.
 * @param {object} proposition proposition concernée
 * @param {string} utilisateurId utilisateur qui fait l'action
 * @returns {{utilisateurId: number, titre: string, description: string}}
 */
export const detailsActivite = (proposition, utilisateurId) =>{
    const autreId = getAutrePartieId(proposition, contexteDe(proposition, utilisateurId));
    return {
        utilisateurId: autreId,
        titre: getNomComplet(autreId),
        description: `avec ${getNomComplet(autreId)}`
    }
}

/**
 * Calcule le total des points d'une liste d'articles.
 * Un article introuvable compte pour 0.
 * @param {string[]} itemsId identifiants des articles
 * @returns {number} total des points
 */
export const sommePoints = (itemsId) => itemsId.reduce((totalPoints, itemId) => (totalPoints + (getItem(itemId)?.point ?? 0)), 0);

/**
 * Calcule la balance d'un échange, du point de vue du proposeur :
 * points des articles demandés moins points des articles offerts.
 * @param {string[]} listeItemsOfferts identifiants des articles offerts
 * @param {string[]} listeItemsDemandes identifiants des articles demandés
 * @returns {number} balance de l'échange
 */
export const calculerBalance = (listeItemsOfferts, listeItemsDemandes) => sommePoints(listeItemsDemandes) - sommePoints(listeItemsOfferts);

/**
 * Indique si le texte cherché se trouve dans le nom de l'autre partie
 * ou dans le nom d'un des articles de la proposition, sans tenir compte
 * des majuscules; un texte vide correspond à tout.
 * @param {object} proposition
 * @param {string} texte texte cherché
 * @param {string} contexte une valeur de CONTEXTE
 * @returns {boolean}
 */
export const correspondRecherche = (proposition, texte, contexte) => {
    const cherche = texte.toLowerCase();
    const nomAutre = getNomComplet(getAutrePartieId(proposition, contexte)).toLowerCase();
    const nomsArticles = [...proposition.itemsOfferts, ...proposition.itemsDemandes]
        .map(getItem)
        .filter((item) => item !== null)
        .map((item) => item.nom.toLowerCase());
    return nomAutre.includes(cherche) || nomsArticles.some((nom) => nom.includes(cherche));
};

/**
 * Retourne les destinataires possibles : tous les utilisateurs
 * sauf celui connecté et les administrateurs.
 * @param {string} uuidConnecte uuid serveur de l'utilisateur connecté
 * @returns {object[]}
 */
export function getDestinatairesCourant(uuidConnecte) {
    return utilisateursDuCache().filter((user) => user.id !== uuidConnecte && !estAdmin(user.id));
}

/**
 * Retrouve un article dans le cache des articles du serveur.
 * @param {string} id uuid de l'article
 * @returns {object|null} l'article, ou null s'il est introuvable
 */
export function getItem(id) { return articleDuCache(id) ?? null; }

/**
 * Retourne les articles d'un utilisateur, lus dans le cache des articles du serveur.
 * @param {string} utilisateurId uuid serveur de l'utilisateur
 * @returns {object[]}
 */
export function getItemsDe(utilisateurId) { return articlesDuCacheDe(utilisateurId); }

/**
 * retourne seulement si l’utilisateur existe et est admin
 * @param {string} id
 * @returns {boolean}
 */
export function estAdmin(id) {
    return getUtilisateur(id)?.role === "admin";
}

/**
 * Retourne le prénom et le nom de l’utilisateur,
 * ou une chaîne vide s’il est introuvable.
 * @param userId
 * @returns {string}
 */
export function getNomComplet(userId) {
    const user = getUtilisateur(userId);
    return (user?.prenom ?? "") + " " + (user?.nom ?? "");
}
