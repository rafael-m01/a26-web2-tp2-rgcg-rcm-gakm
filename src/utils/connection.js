const URL_BASE = "http://localhost:8080/connexion";
const CLE = "UtilisateurConnecté";

// function qui ajoute l'utilisateur connecté dans le local storage
export function setUserConnected(user){

    localStorage.setItem(CLE,JSON.stringify(user));
}

// fuction qui donne l'utilisateur connecté dand le local storage
export function getUserConnected(){

    return JSON.parse(localStorage.getItem(CLE));
}


export async function findUser(email, password){
    const response = await fetch(`${URL_BASE}/${email}/${password}`);
    const body = await response.json();
    if (!response.ok) throw new Error(body.message);

    return body;

}
