import './App.css'
import SideBar from "./Layout/SideBar.jsx";
import {useEffect, useRef, useState} from "react";
import MenuApp from "./components/utilisateurs/MenuApp.jsx";
import {CssBaseline} from "@mui/material";
import LogIn from "./components/utilisateurs/LogIn.jsx";
import {LogStateContext} from "./contexts/LogStateContext.jsx";
import {getUserConnected} from "./utils/connection.js";
import {UpdateUsersContext} from "./contexts/UpdateUsersContext.jsx";
import {UserRefConnectionContext} from "./contexts/UserRefConnectionContext.jsx";
import {listerUtilisateurs} from "./utils/admin/httpAdmin.js";

function App() {


    const [users, setUsers] = useState([])
    const [connection, setConnection] = useState(false)
    const [updateUsers,setUpdateUsers] = useState("");
    const [erreur, setErreur] = useState("")
    const  [isFetching, setIsFetching] = useState(false)
    let user = useRef(null)

    // Cherche les utilisateurs
    useEffect(() =>{
        async function fetchData(){
            setIsFetching(true)
            try {
                const listeUtilisateurs = await listerUtilisateurs()
                setUsers(listeUtilisateurs)
            }catch (e){
                setErreur(e.message)
            }finally {
                setIsFetching(false)
            }
        }
        fetchData()
    },[updateUsers])

    //Gestion de Session principale  (Connexion, Usager et admin)
    const gestionPages = (connection) => {

            if (connection){

                if(user.current.role === 'admin'){
                    return <SideBar users={users} setUsers={setUsers}
                                    isFetching={isFetching} erreur={erreur}/>
                }

                return <MenuApp />
            }
            else if((getUserConnected() !== null)){

                user.current = getUserConnected()
                setConnection(true)
            }else{

                return <LogIn/>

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
