import {useEffect, useState} from "react";
import {actions, rechercherActivite} from "../../utils/admin/httpAdmin.js";
import ActivityTable from "./ActivityTable.jsx";
import Box from "@mui/material/Box";
import {TYPES_ACTIVITE} from "../../utils/echanges/echanges.js";
import {listerActivites, listerUtilisateurs} from "../../utils/admin/httpAdmin.js";

/**
 * Affiche le journal d'audit
 * Il permet de consulter les activités effectuées par les utilisateurs
 * et de filtrer les résultats selon le type d'activité, l'utilisateur ou la date.
 */
export default function AuditLog(){

    const [activities, setActivities] = useState([])
    const [users, setUsers] = useState([])
    const [rechercheActivites, setRechercheActivites] = useState({
        type:'',
        utilisateur:'',
        date:''
    })
    const [isFetching, setIsFetching] = useState(false)
    const [erreur, setErreur] = useState("")

    useEffect(()=>{
        async function fetchActivities(){
            setIsFetching(true)
            setErreur("")
            try {
                const responseUsers = await listerUtilisateurs()
                const responseActivites = await listerActivites()
                setUsers(responseUsers)
                setActivities(responseActivites)
            }catch (e) {
                setErreur(e.message)
            }finally {
                setIsFetching(false)
            }

        }
        fetchActivities()
    },[])

    const getNom = Object.fromEntries(users.map(user => [user.uuid, `${user.prenom} ${user.nom}`]))
    const listeFiltrer = rechercherActivite(activities,rechercheActivites, getNom);

    return(
        <>
            <h1 style={{color:"black"}}>Journal d'audit</h1>
            <Box sx={{  width:'600px', mb:3, mt:3 }}>
                <div style={{position: 'relative', display:'flex', gap:10}}>
                    <input style={{ backgroundColor: 'rgb(191 185 185 / 0.35)',
                        backdropFilter: 'blur(25px)',  border: '1px solid rgba(255, 255, 255, 0.5)',
                        boxShadow: '0 4px 15px rgba(0, 0, 0, 0.10)', width: '100%',
                        fontWeight: 'bold', color: 'inherit',  height:'35px', borderRadius:8, fontSize:14, padding:8}}
                           type="text"
                           placeholder="Utilisateur"
                           value={rechercheActivites.utilisateur}
                           onChange={(e) =>
                               setRechercheActivites({ ...rechercheActivites, utilisateur: e.target.value })}
                    />
                    <input type='date' style={{ backgroundColor: 'rgb(191 185 185 / 0.35)',
                        backdropFilter: 'blur(25px)', width: '100%',
                        fontWeight: 'bold',  color: 'inherit', height:'35px', borderRadius:8, fontSize:14, padding:8}}
                           value={rechercheActivites.date}
                           onChange={(e) =>
                               setRechercheActivites({ ...rechercheActivites, date: e.target.value })}/>

                    <select value={rechercheActivites.type} style={{fontSize:14, fontWeight:"bold"}}
                            onChange={(e) =>
                                setRechercheActivites({ ...rechercheActivites, type: e.target.value })}>
                        <option value=''>Tous les types</option>
                        <option value={TYPES_ACTIVITE.creation}>Proposition</option>
                        <option value={TYPES_ACTIVITE.contre}>Contre-proposition</option>
                        <option value={TYPES_ACTIVITE.ACCEPTEE}>Propositions accepte</option>
                        <option value={TYPES_ACTIVITE.modification}>Propositions modifier</option>
                        <option value={TYPES_ACTIVITE.REFUSEE}>Propositions refuse</option>
                        <option value={TYPES_ACTIVITE.ANNULEE}>Propositions Annuler</option>
                        <option value={actions.creation_utilisateur}>Création d'utilisateur</option>
                        <option value={actions.suppression_utilisateur}>Suppression d'un utilisateur</option>
                        <option value={actions.connexion}>Utilisateurs connecte</option>
                        <option value={actions.deconnexion}>Utilisateurs deconnecte</option>
                    </select>
                </div>
            </Box>
            <ActivityTable
                getNom={getNom}
                activites={listeFiltrer}
                error={erreur} isFetching={isFetching}/>

        </>
    )
}