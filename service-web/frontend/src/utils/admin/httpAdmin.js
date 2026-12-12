const url = ""


export async function listerUtilisateurs(){
    const response = await fetch(`${url}/api/utilisateurs`,{credentials: "include"})
    if (!response.ok){
        const raison = await response.json()
        throw new Error("Erreur lors de la recuperation des utilisateurs" + raison.message)
    }
    return await response.json()
}

export async function ajouterUtilisateur(utilisateur, uuidUserConnected){
    const response = await fetch(`${url}/api/utilisateurs/post?uuidUserConnected=${uuidUserConnected}`, {
        method: "POST",
        credentials: "include",
        headers: {"Content-Type":"application/json",

        },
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
        credentials: "include",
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
        method: "DELETE",
        credentials: "include"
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

    const response = await fetch(`${url}/api/activites${parametresToString ? `?${parametresToString}` : ""}`,{credentials: "include"})
    if (!response.ok) {
        const raison = await response.json()
        throw  new Error("Erreur lors de la recuperation des activites " + raison.message)
    }
    return await response.json()
}

export async function obtenirCote(uuid){
    const response = await fetch(`${url}/echanges/utilisateurs/${uuid}/cote`, {credentials: "include"})

    if (!response.ok){
        const raison = await response.json()
        throw new Error("Erreur lors du calcul de la cote " +raison.message)
    }
    return await response.json()
}

export const emailValide = (email)=>{
    const verifierEmail = email.trim().split("@")
    if (verifierEmail.length !== 2) return false;
    const [avant, apres] = verifierEmail
    if (avant === "") return false;
    if (!apres.includes(".")) return false;
    if (apres.startsWith(".") || apres.endsWith(".")) return false
    return true
}

export function obtenirUtilisateur(users, uuidUser){
    return users.find(u => u.uuid === uuidUser) || null
}

export function verifierDroit(utilisateur, droit){
    if (!utilisateur) return false
    if (utilisateur.role === "admin") return false
    return utilisateur[droit] === true;
}

export function rechercherActivite(activites,{ type, utilisateur, date } = {}, getNom){

    return activites.filter((activite) =>
        (!type || activite.type?.toLowerCase() === type.toLowerCase()) &&
        (!utilisateur || getNom[activite.utilisateurUuid]?.toLowerCase() === utilisateur.toLowerCase())
        && (!date || activite.horodate?.slice(0, 10) === date)
    )
}

export function chargerActivitesRecentes(activites) {
    return activites.slice(0, 3)
}

export function validationAvantCreation(email, users){
    const isExists = users.some(u =>u.email.trim().toLowerCase() === email.trim().toLowerCase())
    if (isExists){
        return "Cet email existe deja !"
    }
    return ""
}

export function validationAvantSuppression(uuid, uuidConnected, users=[]){
    const nombreAdmin = users.filter(u => u.role === "admin").length

    if(uuid === uuidConnected){
        return "Vous ne pouvez pas vous supprimer vous meme"
    }

    const utilisateur = users.find(u => u.uuid === uuid)

    if (utilisateur?.role === "admin" && nombreAdmin === 1){
        return "Il ne reste qu'un seul admin et celui-ci ne peut etre supprimer"
    }
    return ""
}

export const actions = {
    creation_utilisateur: "Creation d'un utilisateur",
    suppression_utilisateur: "Suppression d'utilisateur",
    connexion: "Connexion",
    deconnexion: "Déconnexion",
    modifierDroits: "Modification des droits",
    ajoutItems: "Ajout d'un item"
}

export async function meilleurDealer(){
    const utilisateurs = await listerUtilisateurs()

    const userAvecUneCote = []

    for(const user of utilisateurs){
        if (user.role === "user"){
            const resData = await obtenirCote(user.uuid)

            userAvecUneCote.push({
                nom: user.nom,
                prenom: user.prenom,
                cote: resData.cote
            })
        }
    }

    const cotePositive = userAvecUneCote.filter(u => u.cote > 0)

    return cotePositive.reduce((bestOne, user) => (bestOne === null || user.cote > bestOne.cote ? user : bestOne), null)
}

export function calculerStatistiques(users, activities){

    const todayDate = new Date().toLocaleDateString('fr-CA')

    const findAdmins = users.filter(a => a.role === "admin").length
    const findUsers = users.filter(u => u.role === "user").length

    const nbActivitesAujourdhui = activities.filter(nbA =>
        new Date(nbA.horodate).toLocaleDateString('fr-CA') === todayDate).length

    return {findUsers, findAdmins, nbActivitesAujourdhui}
}

export async function enregistrerActivite(uuidUser, type, details = ""){

    const response = await fetch(`${url}/api/activites/post?uuidUtilisateur=${uuidUser}&type=${type}&details=${details}`, {
        method: "POST",
        credentials: "include"
    })

    if (!response.ok) {
        const raison = await response.json()
        throw new Error(`Erreur : ${raison}`)
    }
    return await response.json()
}