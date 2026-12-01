import './App.css'
import SideBar from "./Layout/SideBar.jsx";
import {chargerUtilisateurs, sauvegarderUtilisateurs} from "./utils/admin/admin.js";
import {useEffect, useRef, useState} from "react";
import userInitiaux from "/src/utils/admin/utilisateurs.js";
import MenuApp from "./components/utilisateurs/MenuApp.jsx";
import {CssBaseline} from "@mui/material";
import LogIn from "./components/utilisateurs/LogIn.jsx";
import {LogStateContext} from "./contexts/LogStateContext.jsx";
import {getUserConnected} from "./utils/connection.js";
import {UpdateUsersContext} from "./contexts/UpdateUsersContext.jsx";
import {UserRefConnectionContext} from "./contexts/UserRefConnectionContext.jsx";

function App() {


    const [users, setUsers] = useState([])
    const [connection, setConnection] = useState(false)
    const [updateUsers,setUpdateUsers] = useState("");
    let user = useRef(null)

    // useEffect(() =>{
    //     const listeUtilisateurs = chargerUtilisateurs()
    //     if (listeUtilisateurs.length === 0){
    //         sauvegarderUtilisateurs(userInitiaux)
    //         setUsers(userInitiaux)
    //     }else {
    //         setUsers(listeUtilisateurs)
    //     }
    // },[updateUsers])

    const gestionPages = (connection) => {

            if (connection){

                if(user.current.role === 'admin'){
                    return <SideBar users={users} setUsers={setUsers}/>
                }

                return <MenuApp />
            }
            else if((getUserConnected() !== null)){

                user.current = getUserConnected()
                setConnection(true)
            }else{

                return <LogIn />
                // return <LoginEssaiAdmin />
            }


    }

  return (
    <>
        <CssBaseline/>
        <LogStateContext value={{connection, setConnection}}>
            <UserRefConnectionContext value={user}>
                <UpdateUsersContext value={setUpdateUsers}>
                    {gestionPages(connection)}
                </UpdateUsersContext>
            </UserRefConnectionContext>
        </LogStateContext>
    </>
  )
}

export default App
