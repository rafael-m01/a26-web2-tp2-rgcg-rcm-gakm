import Typography from '@mui/material/Typography';
import Card from "@mui/material/Card";
import PersonIcon from '@mui/icons-material/Person';
import VerifiedIcon from '@mui/icons-material/Verified';
import {CardContent} from "@mui/material";
import GroupIcon from '@mui/icons-material/Group';

/**
 * Affiche la liste des utilisateurs de l'application
 * Chaque utilisateur peut être sélectionné pour consulter ou modifier
 * ses permissions dans le panneau correspondant
 *
 * @param {Array} users
 * @param {Function} onSelectedUser
 * @returns {JSX.Element} La liste des utilisateurs
 */
export default function UserList({users, onSelectedUser}){
    return(
        <>
                <Card elevation={5} sx={{ maxWidth: 345, width: '80%', m:5, p:2, borderRadius:8 }}>
                    <h2 style={{textAlign: 'center'}}>Utilisateurs <GroupIcon sx={{ verticalAlign: 'middle' }}/></h2>
                    <CardContent>
                        {users.map((user) =>
                            <Typography key={user.uuid} style={{cursor:'pointer'}}
                                        onClick={()=> {
                                            onSelectedUser(user)
                                        } }>
                                {user.role === "admin" ?
                                    <VerifiedIcon style={{ color: "blue" }}/> :
                                    <PersonIcon style={{ color: "black" }}/>
                                }  {user.nom} {user.prenom}
                            </Typography>)}
                    </CardContent>
                </Card>
        </>
    )
}