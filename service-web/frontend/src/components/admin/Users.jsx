import UserTable from "./UserTable.jsx";
import UserFormulaire from "./UserFromulaire.jsx";
import {Button, CircularProgress, Fade} from "@mui/material";
import {useContext, useState} from "react";
import {validationAvantSuppression} from "../../utils/admin/httpAdmin.js";
import Alert from "@mui/material/Alert";
import CheckIcon from '@mui/icons-material/Check';
import PersonAddIcon from '@mui/icons-material/PersonAdd';
import {UserRefConnectionContext} from "../../contexts/UserRefConnectionContext.jsx";
import Typography from "@mui/material/Typography";
import {ajouterUtilisateur as ajouterUtilisateurAPI, supprimerUtilisateurs} from "../../utils/admin/httpAdmin.js"


/**
 * Permet de creer, rechercher et supprimer des utilisateurs
 * @param {Array} users
 * @param {Function} setUsers
 * @param {boolean} isFetching
 * @returns {React.JSX.Element}
 */
export default function Users({users, setUsers, isFetching}){


    const [afficherUserForm, setAfficherUserForm] = useState(false)
    const [recherche, setRecherche] = useState("")
    const [succes, setSucces] = useState(false)
    const [erreur, setErreur] = useState("")
    const [confirmerSuppression, setConfirmerSuppression] = useState(null)
    const userRef = useContext(UserRefConnectionContext)
    const uuidUserConnected = userRef?.current?.uuid

    /**
     * Filtre les utilisateurs selon leur nom, prénom ou email
     * La recherche ne tient pas compte des majuscules et des espaces au début et à la fin
     */
    const filtrerUser = users?.filter((utilisateur) =>
        utilisateur.nom?.trim().toLowerCase().includes(recherche.trim().toLowerCase())
        || utilisateur.prenom?.trim().toLowerCase().includes(recherche.trim().toLowerCase())
        || utilisateur.email?.trim().toLowerCase().includes(recherche.trim().toLowerCase()))



    const ajouterUtilisateur = async (utilisateur) =>{
        try {
            const ajouterUser = await ajouterUtilisateurAPI(utilisateur, userRef?.current?.uuid)
            setUsers( prevState => [ajouterUser, ...prevState])

            setSucces(true)
            setTimeout(()=>setSucces(false), 1000)
            return true

        }catch (e){
            setErreur(e.message)
            return false
        }
    }

    /**
     * Vérifie si un utilisateur peut être supprimé.
     * Si aucune règle ne bloque la suppression, ouvre la confirmation.
     *
     * @param {string} uuid
     */
    const askBeforeDelete = (uuid)=>{
        const userVerify = validationAvantSuppression(uuid, uuidUserConnected, users)

        if (userVerify){
            setErreur(userVerify)
            setTimeout(() => setErreur(""), 5000)
            return
        }
        setConfirmerSuppression(users.find(u => u.uuid === uuid))
    }

    const handleDelete = async (uuid) =>{
        try {
            await supprimerUtilisateurs(uuid, uuidUserConnected)

            setUsers(prevState => prevState.filter(u => u.uuid !== uuid))
            setRecherche("")
            setConfirmerSuppression(null)
            setSucces(true)
            setTimeout(()=> setSucces(false), 2000)
        }catch (e){
            setErreur(e.message)
        }
    }


    return(
        <>
            {afficherUserForm ?
                <UserFormulaire onCreer={ajouterUtilisateur}
                                onAnnuler={()=>setAfficherUserForm(false)}
                                erreur={erreur} setErreur={setErreur} users={users}/>
                :
                <>
                    <div className="div-btn-search">
                        <Button variant="contained" style={{fontWeight:'bold', color:'white', borderRadius:10}}
                                className="btn-ajouterUser"
                                onClick={() => setAfficherUserForm(true)}>
                            <PersonAddIcon/>
                            Creer un utilisateur
                        </Button>
                    </div>
                    <h1 style={{color:"black"}}>Les utilisateurs</h1>
                    {succes && <Alert sx={{fontSize:18, fontWeight:'bold'}} icon={<CheckIcon fontSize="inherit" />} severity="success">
                        Utilisateur cree avec succès
                    </Alert>}
                    {isFetching ?
                        <Typography sx={{marginTop:"30%", textAlign:"center"}}>
                            <Fade
                                in={isFetching}
                                style={{
                                    transitionDelay: isFetching ? '800ms' : '0ms',
                                }}
                                unmountOnExit
                            >
                                <CircularProgress/>
                            </Fade>
                            Fetching data
                        </Typography> :
                        <UserTable users={filtrerUser}
                                   setRecherche={setRecherche}
                                   onDeleteUser={askBeforeDelete}
                                   erreur={erreur}
                                   confirmerSuppression={confirmerSuppression}
                                   setConfirmerSuppression={setConfirmerSuppression}
                                   onConfirmDelete={handleDelete}/>
                    }
                    {erreur && <h2>{erreur}</h2>}
                </>
                }
        </>
    )
}