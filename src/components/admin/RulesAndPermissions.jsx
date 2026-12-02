import UserList from "./UserList.jsx";
import PermissionsPanel from "./PermissionsPanel.jsx";
import {useState} from "react";
import SecurityIcon from '@mui/icons-material/Security';



/**
 * Permet de gérer les rôles et les permissions des utilisateurs
 *
 * Il affiche la liste des utilisateurs et permet de sélectionner un utilisateur
 * pour consulter ou modifier ses droits.
 *
 * @param {Array} users
 * @param {Function} setUsers
 * @returns {JSX.Element} L'interface de gestion des rôles et permissions
 */
export default function RulesAndPermissions({users, setUsers}){

    const [selectedUser, setSelectedUser] = useState(null)

    const updatePermission = (newRight) =>{
        setSelectedUser(newRight)
        setUsers(prevState => prevState.map(user => user.uuid === newRight.uuid ? newRight : user))
    }


    return(
        <>
            <h1 style={{color:"black",  marginBottom: "40px"}}>Roles et Permissions <SecurityIcon sx={{ verticalAlign: 'middle' }}/></h1>

            <div className="list-permissions"
                 style={{backgroundColor: 'rgb(241 239 239 / 0.55)', color:'white', borderRadius:15}}>
                <div className='permission-column'>
                        <UserList users={users} onSelectedUser={setSelectedUser}/>
                </div>
                <div className='permission-column'>
                    <PermissionsPanel user={selectedUser} onModify={updatePermission} users={users}/>
                </div>
            </div>

        </>
    )
}