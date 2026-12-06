const URL_BASE = "http://localhost:8080/echanges";

// Utilisateurs du serveur (module d'administration)
const URL_UTILISATEURS = "http://localhost:8080/api/utilisateurs";

// Utilisateurs du serveur, chargés au démarrage de la page d'échanges
let cacheUtilisateurs = [];

// Articles du serveur (entité Article du module utilisateurs), tous propriétaires confondus
let cacheArticles = [];

/**
 * Appelle le serveur et retourne le corps JSON de la réponse.
 * fetch ne rejette pas sur un 4xx ou un 5xx : on teste reponse.ok nous-mêmes.
 * @param {string} url
 * @param {object} [options] options de fetch
 * @returns {Promise<any>} corps de la réponse
 * @throws {Error} avec le message du serveur si la réponse n'est pas ok
 */
async function appeler(url, options) {
    const reponse = await fetch(url, options);
    const corps = await reponse.json();
    if (!reponse.ok) throw new Error(corps.message);
    return corps;
}

/**
 * Construit les options d'une requête avec un corps JSON.
 * @param {string} methode POST, PATCH...
 * @param {object} corps objet à envoyer
 * @returns {object} options de fetch
 */
const avecCorps = (methode, corps) => ({
    method: methode,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(corps),
});

/**
 * Traduit une proposition du serveur (DTO) vers le format du front.
 * @param {object} dto PropositionDTO reçu du serveur
 * @returns {object} proposition au format du module d'échanges
 */
export function adapterProposition(dto) {
    return {
        id: dto.uuid,
        statut: dto.statut,
        proposeurId: dto.uuidProposeur,
        recepteurId: dto.uuidRecepteur,
        itemsOfferts: dto.uuidsOfferts,
        itemsDemandes: dto.uuidsDemandes,
        balance: dto.balance,
        description: dto.description,
        propositionOrigineId: dto.uuidOrigine
    };
}

/**
 * Liste les propositions où l'utilisateur est proposeur ou récepteur.
 * @param {string} uuidUtilisateur uuid serveur de l'utilisateur
 * @returns {Promise<object[]>}
 */
export async function listerPropositions(uuidUtilisateur) {
    const dtos = await appeler(`${URL_BASE}/propositions?utilisateur=${uuidUtilisateur}`);
    return dtos.map(adapterProposition);
}

/**
 * Change le statut d'une proposition (acceptée, refusée ou annulée).
 * @param {string} uuid uuid de la proposition
 * @param {string} statut ACCEPTEE, REFUSEE ou ANNULEE
 * @param {string} uuidUtilisateur uuid serveur de l'utilisateur qui agit
 * @returns {Promise<object>} proposition mise à jour
 */
export async function changerStatutProposition(uuid, statut, uuidUtilisateur) {
    const dto = await appeler(`${URL_BASE}/propositions/${uuid}/statut`,
        avecCorps("PATCH", { statut, uuidUtilisateur }));
    return adapterProposition(dto);
}

/**
 * Crée une proposition. Le serveur impose le statut, l'uuid et la balance.
 * @param {object} proposition proposeurId et recepteurId doivent être des uuid serveur
 * @returns {Promise<object>} proposition créée
 */
export async function creerProposition(proposition) {
    const dto = await appeler(`${URL_BASE}/propositions`, avecCorps("POST", {
        uuidProposeur: proposition.proposeurId,
        uuidRecepteur: proposition.recepteurId,
        uuidsOfferts: proposition.itemsOfferts,
        uuidsDemandes: proposition.itemsDemandes,
        description: proposition.description,
    }));
    return adapterProposition(dto);
}

/**
 * Obtient la cote de négociation d'un utilisateur, calculée par le serveur.
 * @param {string} uuidUtilisateur uuid serveur de l'utilisateur
 * @returns {Promise<number>} cote
 */
export async function obtenirCote(uuidUtilisateur) {
    const dto = await appeler(`${URL_BASE}/utilisateurs/${uuidUtilisateur}/cote`);
    return dto.cote;
}

/**
 * Modifie les articles d'une proposition envoyée (seul le proposeur peut le faire).
 * @param {string} uuid uuid de la proposition
 * @param {object} modifs itemsOfferts et itemsDemandes
 * @param {string} uuidUtilisateur uuid serveur du proposeur
 * @returns {Promise<object>} proposition mise à jour
 */
export async function envoyerModification(uuid, modifs, uuidUtilisateur) {
    const dto = await appeler(`${URL_BASE}/propositions/${uuid}`, avecCorps("PATCH", {
        uuidUtilisateur,
        uuidsOfferts: modifs.itemsOfferts,
        uuidsDemandes: modifs.itemsDemandes,
    }));
    return adapterProposition(dto);
}

/**
 * Envoie une contre-proposition à une proposition reçue.
 * Le serveur impose le récepteur, le statut et la proposition d'origine.
 * @param {string} uuidOriginale uuid de la proposition à laquelle on répond
 * @param {object} contre itemsOfferts, itemsDemandes et description
 * @param {string} uuidUtilisateur uuid serveur de celui qui contre-propose
 * @returns {Promise<object>} contre-proposition créée
 */
export async function envoyerContreProposition(uuidOriginale, contre, uuidUtilisateur) {
    const dto = await appeler(`${URL_BASE}/propositions/${uuidOriginale}/contre`, avecCorps("POST", {
        uuidProposeur: uuidUtilisateur,
        uuidsOfferts: contre.itemsOfferts,
        uuidsDemandes: contre.itemsDemandes,
        description: contre.description,
    }));
    return adapterProposition(dto);
}

/**
 * Traduit un article du serveur vers le format du module d'échanges.
 * @param {object} dto ArticleDTO (uuid, titre, src, description, etat, unites, proprietaire)
 * @returns {object} article avec id, nom, src, point et proprietaireId
 */
function adapterArticle(dto) {
    return {
        id: dto.uuid,
        nom: dto.titre,
        src: dto.src,
        point: dto.unites,
        proprietaireId: dto.proprietaire,
    };
}

/**
 * Charge tous les articles du serveur dans le cache.
 * @returns {Promise<object[]>}
 */
export async function listerArticles() {
    const dtos = await appeler(`${URL_BASE}/articles`);
    cacheArticles = dtos.map(adapterArticle);
    return cacheArticles;
}

/**
 * Retrouve un article dans le cache.
 * @param {string} id uuid de l'article
 * @returns {object|undefined}
 */
export function articleDuCache(id) {
    return cacheArticles.find((a) => a.id === id);
}

/**
 * Retourne les articles du cache appartenant à un utilisateur.
 * @param {string} proprietaireId uuid serveur du propriétaire
 * @returns {object[]}
 */
export function articlesDuCacheDe(proprietaireId) {
    return cacheArticles.filter((a) => a.proprietaireId === proprietaireId);
}

/**
 * Traduit un utilisateur du serveur vers le format du module d'échanges :
 * on ajoute id (= uuid) pour que les composants n'aient qu'un seul identifiant.
 * @param {object} dto UsersDTO (uuid, nom, prenom, email, role, proposer, contreProposer, accepte)
 * @returns {object} utilisateur avec id
 */
const adapterUtilisateur = (dto) => ({...dto, id: dto.uuid});

/**
 * Charge tous les utilisateurs du serveur dans le cache.
 * @returns {Promise<object[]>}
 */
export async function listerUtilisateurs() {
    const dtos = await appeler(URL_UTILISATEURS);
    cacheUtilisateurs = dtos.map(adapterUtilisateur);
    return cacheUtilisateurs;
}

/**
 * Retrouve un utilisateur dans le cache.
 * @param {string} uuid uuid serveur de l'utilisateur
 * @returns {object|undefined}
 */
export function utilisateurDuCache(uuid) {
    return cacheUtilisateurs.find((u) => u.id === uuid);
}

/**
 * Retourne tous les utilisateurs du cache.
 * @returns {object[]}
 */
export function utilisateursDuCache() {
    return cacheUtilisateurs;
}