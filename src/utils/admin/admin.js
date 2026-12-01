import { v4 as uuid } from 'uuid';
import {listerUtilisateurs, obtenirCote} from "./httpAdmin.js";

const CLE = "users"
const CLEactivites = "activites"


export function sauvegarderUtilisateurs(utilisateur){
    localStorage.setItem(CLE, JSON.stringify(utilisateur))
}

export function chargerUtilisateurs(){
    const liste = JSON.parse(localStorage.getItem(CLE)) || []
    return liste
}

export function creerUtilisateur({nom, prenom, email, password, role = "user"}){
    const liste = chargerUtilisateurs()

    // const ids = liste.map(u => Number(u.id)).filter(id => !isNaN(id));
    // const prochainId = ids.length > 0 ? Math.max(...ids) + 1 : 1;

    const nouvelUtilisateur = {
        // id: prochainId,
        id: uuid(),
        nom,
        prenom,
        email,
        password,
        role,
    }

    if (role === "user") {
        nouvelUtilisateur.droits = {
            proposer: true,
            contreProposer: true,
            accepte: true,
        }
        nouvelUtilisateur.items = []
        nouvelUtilisateur.wishList = []
    }

    const nouvelleListe = [nouvelUtilisateur, ...liste]
    sauvegarderUtilisateurs(nouvelleListe)
    return nouvelUtilisateur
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

export function obtenirUtilisateur(idUser){
    const liste = chargerUtilisateurs()
    const utilisateur = liste.find(u => u.id === idUser)
    if (!utilisateur) return false
    return utilisateur
}

export function modifierDroits(id, nouveauDroit){
    const liste = chargerUtilisateurs()
    const utilisateur = liste.find((u) => u.id === id)

    if (!utilisateur) return false

    const mAjUser = {...utilisateur, droits: {...utilisateur.droits, ...nouveauDroit}}
    const nouvelleListe = liste.map((u) =>
        u.id === id ? mAjUser : u
    );
    sauvegarderUtilisateurs(nouvelleListe)
    return mAjUser
}

export function effacerUtilisateur(id){
    const listeUsers = chargerUtilisateurs()
    const nouvelleListe = listeUsers.filter((user) => user.id !== id)
    sauvegarderUtilisateurs(nouvelleListe)
    return nouvelleListe
}

export function verifierDroit(id, droit){
    const utilisateur = obtenirUtilisateur(id)

    if (!utilisateur) return false
    if (utilisateur.role === "admin") return false

    return utilisateur.droits?.[droit] === true
}

export function chargerActivites(){
    const listeActivites = JSON.parse(localStorage.getItem(CLEactivites)) || []
    return listeActivites
}

export function sauvegarderActivites(activite){
    localStorage.setItem(CLEactivites, JSON.stringify(activite))
}

export function enregistrerActivite(idUser, role, details = {}){

    const liste = chargerActivites()


    const ids = liste.map(a => Number(a.id)).filter(id => !isNaN(id));
    const prochainId = ids.length > 0 ? Math.max(...ids) + 1 : 1;

    const nouvelleActivite = {
        id: prochainId,
        idUser,
        horodate: new Date().toISOString(),
        role,
        details
    }

    sauvegarderActivites([nouvelleActivite, ...liste])
    return nouvelleActivite
}

export function rechercherActivite(activites,{ type, utilisateur, date } = {}, getNom){

    return activites.filter((activite) =>
        (!type || activite.type?.toLowerCase() === type.toLowerCase()) &&
        (!utilisateur || getNom[activite.utilisateurUuid]?.toLowerCase() === utilisateur.toLowerCase())
        && (!date || activite.horodate?.slice(0, 10) === date)
    )
}

export function calculerStatistiques(users, activities){

    const todayDate = new Date().toLocaleDateString('fr-CA')

    const findAdmins = users.filter(a => a.role === "admin").length
    const findUsers = users.filter(u => u.role === "user").length

    const nbActivitesAujourdhui = activities.filter(nbA =>
        new Date(nbA.horodate).toLocaleDateString('fr-CA') === todayDate).length

    return {findUsers, findAdmins, nbActivitesAujourdhui}
}

export function chargerActivitesRecentes() {
    return chargerActivites().slice(0, 3)
}

export function validationAvantCreation(email){
    const isExists = chargerUtilisateurs().some(u =>u.email.trim().toLowerCase() === email.trim().toLowerCase())
    if (isExists){
        return "Cet email existe deja !"
    }
    return ""
}

export function validationAvantSuppression(uuid, uuidConnected, users=[]){
    const nombreAdmin = chargerUtilisateurs().filter(u => u.role === "admin").length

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