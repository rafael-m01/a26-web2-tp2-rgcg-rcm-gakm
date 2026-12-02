import {calculerStatistiques} from "../../utils/admin/httpAdmin.js";
import StatsCard from "./StatsCard.jsx";
import LeaderboardIcon from '@mui/icons-material/Leaderboard';
import Card from "@mui/material/Card";
import WatchLaterIcon from '@mui/icons-material/WatchLater';
import BestDealer from "./BestDealer.jsx";
import {useEffect, useState} from "react";
import {listerActivites, listerUtilisateurs} from "../../utils/admin/httpAdmin.js";


/**
 * Affiche le tableau de bord
 *
 * Il récupère les utilisateurs et les activités depuis le backend,
 * puis affiche les statistiques, les activités récentes et le meilleur négociateur.
 *
 * @returns {JSX.Element} Le tableau de bord de l'application
 */
export default function DashBoard(){

    const [users, setUsers] = useState([])
    const [activities, setActivities] = useState([])
    const [isFetching, setIsFetching] = useState(false)
    const [error, setError] = useState("")

    useEffect(()=>{
        async function fetchData(){
            setIsFetching(true)
            try {
                const responseUsers = await listerUtilisateurs()
                const responseActivities = await listerActivites()

                setUsers(responseUsers)
                setActivities(responseActivities)
            }catch (e){
                setError(e.message)
            }finally {
                setIsFetching(false)
            }
        }
        fetchData()
    },[])

    const activitesRecentes = activities.slice(0, 5)
    const getNom = Object.fromEntries(users.map(u => [u.uuid, `${u.prenom} ${u.nom}`]))

    return(
        <>
            <h1 style={{color:"black"}}>Tableau de board <LeaderboardIcon sx={{ verticalAlign: 'middle', color:'dodgerblue'}}/></h1>
            {isFetching ? <h2>Chargement ...</h2> :
                <>
                    <StatsCard stats={calculerStatistiques(users, activities)}/>
                    <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:2}}>
                        <Card sx={{ width:'auto', margin:1, borderRadius:5, textAlign:'center', marginTop:4, paddingTop:2,
                            backgroundColor: 'rgb(241 239 239 / 0.74)'}} className='recent-activity'>
                            <h2 style={{color:'dodgerblue'}}><WatchLaterIcon sx={{ verticalAlign: 'middle', fontSize:40 }}/> Activités récentes</h2>
                            <ul style={{margin:18, padding:10}}>
                                {activitesRecentes.map((a) => (
                                    <li key={a.uuid} style={{fontSize:20, fontWeight:'bold', margin:12, listStyleType:'none', textAlign:'left'}}>
                                        <span style={{color: 'dodgerblue'}}>{getNom[a.utilisateurUuid] || "Inconnu"}</span> ({a.type}) à {new Date(a.horodate).toLocaleTimeString('fr-CA')}

                                        <div style={{fontSize:18, fontWeight:'normal', color:'gray', marginTop:4, paddingLeft:8}}>
                                            {a.details || "Aucun détail disponible"}
                                        </div>
                                    </li>
                                ))}
                                {activitesRecentes.length === 0 && <p>Aucune activité pour le moment.</p>}
                            </ul>
                            {error && <h2>{error}</h2>}
                        </Card>
                        <Card sx={{ width:'auto', margin:1, borderRadius:5, marginTop:4, paddingTop:1,
                            backgroundColor: 'rgb(241 239 239 / 0.74)',
                            display:"flex", justifyContent:"center", alignItems:"center"}}>
                            <BestDealer/>
                        </Card>
                    </div>
                </>
            }
        </>
    )
}