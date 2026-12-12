import {v4 as uuidv4} from "uuid";

const URL_BASE = "/utilisateurs";

export async function findAllArticlesFromUser(uuid){
    const response = await fetch(`${URL_BASE}/allArticles/${uuid}`,{credentials: "include"});

    if(!response.ok){throw new Error("Erreur lors de la récupération des articles")}

    const body = await response.json();


    return body;
}

export async function addArticleToUser(article){

    const dto = {
        uuid : uuidv4(),
        titre : article.titre,
        src: article.src,
        description: article.description,
        etat: article.etat,
        unites: article.unites,
        proprietaire: article.proprietaire

    }

    const response = await fetch(`${URL_BASE}/addArticle`,{
        method:"POST",
        credentials: "include",
        headers: {"Content-Type":"application/json"},
        body: JSON.stringify(dto)});

        if(!response.ok){throw new Error("Erreur lors de l'ajout d'un article")}

        return await response.json();
}

export async function modifyArticleFromUser(article,uuid){

    const dto = {
        uuid : uuid,
        titre : article.titre,
        src: article.src,
        description: article.description,
        etat: article.etat,
        unites: article.unites,
        proprietaire: article.proprietaire

    }

    const response = await fetch(`${URL_BASE}/modifyArticle`,
        {
           method:"PATCH",
            credentials: "include",
           headers: {"Content-Type":"application/json"},
            body: JSON.stringify(dto)
        });

    if(!response.ok){throw new Error(`impossible de modifier article ${uuid}`)}

    return await response.json();


}
export async function removeArticleFromUser(uuid){

    const response = await fetch(`${URL_BASE}/deleteArticle/${uuid}`,
        {
            method : "DELETE",
            credentials: "include"
        });

    if(!response.ok){throw new Error(`impossible d'éffacer article ${uuid}`)}

    return response;
}

