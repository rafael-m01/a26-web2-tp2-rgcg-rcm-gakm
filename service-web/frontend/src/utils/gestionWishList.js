import {v4 as uuidv4} from "uuid";

const URL_BASE = "/utilisateurs";


/**
 * Enleve un wish d'un usager
 * @param uuid
 * @returns {Promise<Response>}
 */
export async function removeWishFromUser(uuid){

    const response = await fetch(`${URL_BASE}/deleteWish/${uuid}`, { method: "DELETE" });

    if(!response.ok){throw new Error(`impossible d'éffacer le wish ${uuid}`)}

    return response;
}

/**
 * ajoute un wish a l'usager
 * @param wish
 * @returns {Promise<string>}
 */
export async function addWishToUser(wish){

    const dto = {
        uuid : uuidv4(),
        titre: wish.titre,
        src: wish.src,
        proprietaire : wish.proprietaire

    }

    const response = await fetch(`${URL_BASE}/addWish`,{
        method:"POST",
        headers: {"Content-Type":"application/json"},
        body: JSON.stringify(dto)});

    if(!response.ok){throw new Error("Erreur lors de l'ajout d'un wish")}

    return await response.text();
}

/**
 * Pour récuperer tous les wishes sauf celui de l'usager
 * @param uuidUtilisateurConnecte
 * @returns {Promise<any>}
 */
export async function getAllWishes(uuidUtilisateurConnecte){
    const response = await fetch(`${URL_BASE}/wishes/${uuidUtilisateurConnecte}`);

    if(!response.ok){throw new Error("Erreur lors de la récupération des articles")}

    const body = await response.json();


    return body;
}

/**
 * Fonction pour trouver les wishes cherchés
 * @param uuidUtilisateurConnecte
 * @param keyword
 * @returns {Promise<any>}
 */
export async function getSearchedWishes(uuidUtilisateurConnecte, keyword){

    const response = await fetch(
        `${URL_BASE}/searchWish/${uuidUtilisateurConnecte}/${encodeURIComponent(keyword)}`
    );
    if(!response.ok){throw new Error("Erreur lors de la récupération des wishes avec keyword")}

    const body = await response.json();


    return body;

}

/**
 * Trouver les wishes de l'usager
 * @param uuid
 * @returns {Promise<any>}
 */
export async function getWishesFromUser(uuid){

    const response = await fetch(`${URL_BASE}/wishesUser/${uuid}`);

    if(!response.ok){throw new Error("Erreur lors de la récupération des wishes du user " + uuid)}

    const body = await response.json();


    return body;

}