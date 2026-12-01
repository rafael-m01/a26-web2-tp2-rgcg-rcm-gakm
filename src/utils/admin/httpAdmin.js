const url = "http://localhost:8080"


export async function listerUtilisateurs(){
    const response = await fetch(`${url}/api/utilisateurs`)
    if (!response.ok){
        const raison = await response.json()
        throw new Error("Erreur lors de la recuperation des utilisateurs" + raison.message)
    }
    return await response.json()
}

export async function ajouterUtilisateur(utilisateur, uuidUserConnected){
    const response = await fetch(`${url}/api/utilisateurs/post?uuidUserConnected=${uuidUserConnected}`, {
        method: "POST",
        headers: {"Content-Type":"application/json"},
        body: JSON.stringify(utilisateur)
    })

    if (!response.ok) {
        const raison = await response.json()
        throw new Error("L'utilisateur n'a pas pu etre ajoute " + raison.message)
    }
    return await response.json()
}

export async function modifierUserRight(uuid, utilisateur, uuidUserConnected){
    const response = await fetch(`${url}/api/utilisateurs/droits/${uuid}?uuidUserConnected=${uuidUserConnected}`,{
        method: "PUT",
        headers: {"Content-Type":"application/json"},
        body: JSON.stringify(utilisateur)
    })

    if (!response.ok){
        const raison = await response.json()
        throw  new Error("Le droit n'a pas pu etre modifie " + raison.message)
    }

    return await response.json()
}

export async function supprimerUtilisateurs(uuid, uuidUserConnected){
    const response = await fetch(`${url}/api/utilisateurs/delete/${uuid}?uuidUserConnected=${uuidUserConnected}`,{
        method: "DELETE"
    })

    if (!response.ok) {
        const raison = await response.json()
        throw new Error("L'utilisateur n'a pas pu etre supprimer" + raison.message)
    }
}


export async function listerActivites(type, utilisateurUuid, date){

    const parametres = new URLSearchParams();

    if (type) parametres.append("type", type)
    if (utilisateurUuid) parametres.append("utilisateurUuid", utilisateurUuid)
    if (date) parametres.append("date", date)

    const parametresToString = parametres.toString()

    const response = await fetch(`${url}/api/activites${parametresToString ? `?${parametresToString}` : ""}`)
    if (!response.ok) {
        const raison = await response.json()
        throw  new Error("Erreur lors de la recuperation des activites " + raison.message)
    }
    return await response.json()
}

export async function connecterUnUtilisateur(utilisateur) {
    const response = await fetch(
        `${url}/api/utilisateurs/connexion`,
        {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(utilisateur)
        }
    );

    if (!response.ok) {
        const raison =  await response.json()
        throw new Error("Erreur lors de la connexion" + raison.message);
    }

    return await response.json();
}

export async function obtenirCote(uuid){
    const response = await fetch(`${url}/echanges/utilisateurs/${uuid}/cote`)

    if (!response.ok){
        const raison = response.json()
        throw new Error("Erreur lors du calcul de la cote " +raison.message)
    }
    return await response.json()
}
