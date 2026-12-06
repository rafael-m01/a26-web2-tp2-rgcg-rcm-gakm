import {ecrire, lire} from "./stockage.js";
import {listerUtilisateurs, ajouterUtilisateur} from "../admin/httpAdmin.js";
import {getUserConnected, setUserConnected} from "../connection.js";
import {contexteDe, getAutrePartieId, transfererArticles} from "./echanges.js";
import {articleDuCache, articlesDuCacheDe, emailServeurParUuid, uuidServeurParEmail} from "./apiEchanges.js";
const CLE_PROPOSITION = "propositions"

/**
 * Retrouve un utilisateur à partir de son id local, ou de son uuid serveur
 * (TEMPORAIRE : le lien entre les deux se fait par l'email).
 * @param {string} id id local ou uuid serveur
 * @returns {object|null} l'utilisateur, ou null s'il est introuvable
 */
export async function getUtilisateur(id) {
    const emailServeur = emailServeurParUuid(id);
    return await listerUtilisateurs().find((user) => user.id === id || (emailServeur && user.email === emailServeur)) ?? null;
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
 * Retourne l'utilisateur connecté, relu dans la liste des utilisateurs
 * enregistrés, ou null s'il est introuvable.
 * @returns {object|null}
 */
export async function getUtilisateurCourant() {
    const connecte = getUserConnected();
    return await listerUtilisateurs().find((user) => user.email === connecte?.email) ?? null;
}

/**
 * Retourne la liste des utilisateurs autre que celui connecté
 * @returns {*}
 */
export async function getDestinatairesCourant() {
    const userId = getUtilisateurCourant()?.id;
    return await listerUtilisateurs().filter((user) => user.id !== userId && !estAdmin(user.id));
}

/**
 * Retrouve un article dans le cache des articles du serveur.
 * @param {string} id uuid de l'article
 * @returns {object|null} l'article, ou null s'il est introuvable
 */
export function getItem(id) { return articleDuCache(id) ?? null; }

/**
 * TEMPORAIRE : uuid serveur d'un utilisateur local, retrouvé par son email.
 * @param {string} idLocal id de l'utilisateur dans le localStorage
 * @returns {string} uuid serveur, ou l'id reçu s'il n'y a pas de correspondance
 */
export const uuidServeurDe = (idLocal) => uuidServeurParEmail(getUtilisateur(idLocal)?.email) ?? idLocal;

/**
 * Retourne les articles d'un utilisateur, lus dans le cache des articles du serveur.
 * @param {string} utilisateurId id local ou uuid serveur de l'utilisateur
 * @returns {object[]}
 */
export function getItemsDe(utilisateurId) { return articlesDuCacheDe(uuidServeurDe(utilisateurId)); }

/**
 * Retourne les propositions sauvegardées dans le navigateur,
 * ou une liste vide s’il n’y en a pas encore.
 * @returns {object[]}
 */
export function getAllPropositions() {
    return lire(CLE_PROPOSITION) ?? [];
}

/**
 * Enregistre la liste des propositions dans le navigateur.
 * @param {object[]} liste liste des propositions à sauvegarder
 */
export function sauvegarderPropositions(liste) {
    ecrire(CLE_PROPOSITION, liste);
}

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

/**
 * Adapte la forme de donnee de l objet article recu pour correspondre a celui utilise
 * Traduit un article du module des utilisateurs (titre, image, unites)
 * vers le format du module d’échanges (nom, src, point)
 * @param {object} article
 * @returns {object}
 */
export function adapterArticle(article) {
    return {...article, nom: article.titre, src: article.image, point: Number(article.unites)}
}

/**
 * Transfère les articles de la proposition entre le proposeur et
 * le récepteur, sauvegarde la liste des utilisateurs,
 * puis met à jour la copie de l’utilisateur connecté utilisée par l’inventaire.
 * @param {object} proposition proposition acceptée
 */
export function appliquerTransfert(proposition) {
    const nouveauxUtilisateurs = transfererArticles(listerUtilisateurs(), proposition);
    // sauvegarderUtilisateurs(nouveauxUtilisateurs);
    const utilisateurConnecte = nouveauxUtilisateurs.find((u) => u.id === getUserConnected()?.id);
    if (utilisateurConnecte) setUserConnected(utilisateurConnecte);
}
