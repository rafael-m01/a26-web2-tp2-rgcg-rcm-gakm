import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import Typography from "@mui/material/Typography";
import VerifiedIcon from '@mui/icons-material/Verified';
import PersonIcon from '@mui/icons-material/Person';
import {obtenirUtilisateur} from "../../utils/admin/admin.js";
import {Button, CardContent} from "@mui/material";
import {useContext, useState} from "react";
import Alert from "@mui/material/Alert";
import CheckIcon from '@mui/icons-material/Check';
import VerifiedUserIcon from '@mui/icons-material/VerifiedUser';
import AssignmentIndIcon from '@mui/icons-material/AssignmentInd';
import {modifierUserRight} from "../../utils/admin/httpAdmin.js";
import {UserRefConnectionContext} from "../../contexts/UserRefConnectionContext.jsx";


/**
 * Permet de consulter et de modifier les permissions d'un utilisateur
 *
 * L'administrateur peut activer ou désactiver les droits d'un utilisateur,
 * puis enregistrer les modifications auprès du backend.
 *
 * @param {Object} user  Utilisateur dont les permissions doivent être modifiées
 * @param {Function} onModify  Fonction qui met à jour les informations de l'utilisateur
 * @returns {JSX.Element} Le panneau de gestion des permissions
 */
export default function PermissionsPanel({user, onModify}){

    console.log("MON COMPOSANT PERMISSIONS PANEL EST EXECUTE");

    const [succes, setSucces] = useState(false)
    const [error, setError] = useState("")
    const userRef = useContext(UserRefConnectionContext);
    const uuidUserConnected = userRef?.current?.id;


    const handleChangeRights = (nom, valeur) =>{
        const userModifie = {
            ...user,
            droits: {
                ...user.droits,
                [nom]: valeur
            }
        }

        onModify(userModifie)
    }

    const handleSave = async () =>{
        if (user.role === "user") {
            try {
                const utilisateurModifie = await modifierUserRight(
                    user.uuid,
                    user,
                    uuidUserConnected
                );

                onModify(utilisateurModifie);
                setSucces(true);
                setTimeout(() => setSucces(false), 2500);

            } catch (e) {
                setError(e.message)
            }
        }
    }

    const handleAnnuler = () =>{
        const utilisateurAncien = obtenirUtilisateur(user.id)
        if (utilisateurAncien) onModify(utilisateurAncien)
    }


    return(
        <>

                <Card elevation={5} sx={{ maxWidth: 700, width: '150%', p:2, m:5, borderRadius:8 }}>
                   
                    <h2 style={{ textAlign: 'center' }}>Permissions <VerifiedUserIcon sx={{ verticalAlign: 'middle' }}/></h2>
                    {error && <h2>{error}</h2>}
                    {!user ? <Typography sx={{textAlign: 'center', fontSize:18, fontWeight:'bold', my:5}}>
                            Veuillez selectionner un utilisateur dans la liste pour pouvoir modifier ses droits
                        </Typography>
                        :
                        <>
                        <Box sx={{ display: 'flex', width: '100%', alignItems: 'center' }}>
                            <Typography sx={{ fontSize: 30, fontWeight: 'bold', p:2, display: 'flex', alignItems: 'center', gap: 1 }}>
                                {user.role === 'user' ? (
                                    <PersonIcon style={{ color: "black", fontSize: 30 }} />
                                ) : (
                                    <VerifiedIcon style={{ color: "blue", fontSize: 30 }} />
                                )}
                                {user.nom}
                            </Typography>
                                    <Typography
                                        sx={{fontSize:20, fontWeight:'bold', my:1, marginLeft:'auto'}}
                                        className="role-text">{user.role.toUpperCase()}
                                    </Typography>
                        </Box>

                            <Typography sx={{fontSize:20, fontWeight:'bold', paddingLeft:2.5}}>
                                <AssignmentIndIcon sx={{ verticalAlign: 'middle' }}/> {user.email}
                            </Typography>

                            {succes &&
                                <Alert sx={{fontSize:18, fontWeight:'bold'}} icon={<CheckIcon fontSize="inherit" />} severity="success">
                                    Droit modifie avec succès
                                </Alert>
                            }

                            <Box sx={{width:'100%', border:'1px dotted', my:2}}></Box>

                            {user.role === 'admin' ? (
                                <Typography sx={{textAlign: 'center', fontSize:18, fontWeight:'bold', my:5}}>
                                    Les administrateurs n'ont pas de droits d'échange à gérer.
                                </Typography>
                            ) : (
                                <>
                                    <Typography sx={{fontSize:18, fontWeight:'bold'}}>
                                        <div className='rigths-permissions'>
                                            Permission de faire une proposition
                                            <input
                                                type="checkbox"
                                                style={{margin:15, transform: 'scale(1.5)', cursor: 'pointer'}}
                                                checked={user.droits?.proposer ?? false}
                                                onChange={(e)=>
                                                    handleChangeRights("proposer", e.target.checked)}
                                            />
                                        </div>
                                    </Typography>
                                    <Typography sx={{fontSize:18, fontWeight:'bold'}}>
                                        <div className='rigths-permissions'>
                                            Permission de contre-proposer une proposition
                                            <input
                                                type="checkbox"
                                                style={{margin:15, transform: 'scale(1.5)', cursor: 'pointer'}}
                                                checked={user.droits?.contreProposer ?? false}
                                                onChange={(e)=>
                                                    handleChangeRights("contreProposer",e.target.checked)}
                                            />
                                        </div>
                                    </Typography>
                                    <Typography sx={{fontSize:18, fontWeight:'bold'}}>
                                        <div className='rigths-permissions'>
                                            Permission d'accepter une proposition
                                            <input
                                                type="checkbox"
                                                style={{margin:15, transform: 'scale(1.5)', cursor: 'pointer'}}
                                                checked={user.droits?.accepte ?? false}
                                                onChange={(e)=>
                                                    handleChangeRights("accepte", e.target.checked)}
                                            />
                                        </div>
                                    </Typography>
                                </>
                            )}

                            <CardContent>
                                <Box sx={{
                                    display:'flex',
                                    flexDirection: 'inline',
                                    justifyContent: 'space-between',
                                    alignItems:'center',
                                    width:'100%',
                                    boxSizing: 'border-box',
                                }}>
                                    <Button variant="contained" color="error" onClick={handleAnnuler}>
                                        Annuler
                                    </Button>
                                    <Button variant="contained" color="success"
                                            disabled={user.role === "admin"} onClick={handleSave}>
                                        Enregistrer
                                    </Button>
                                </Box>
                            </CardContent>
                        </>
                    }
                </Card>
        </>
    )
}