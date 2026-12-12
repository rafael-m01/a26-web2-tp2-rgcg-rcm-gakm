
import './App.css'
import SideBar from "./Layout/SideBar.jsx";
import {useEffect, useRef, useState} from "react";
import MenuApp from "./components/utilisateurs/MenuApp.jsx";
import {CssBaseline} from "@mui/material";
import LogIn from "./components/utilisateurs/LogIn.jsx";

import {LogStateContext} from "./contexts/LogStateContext.jsx";
import {UpdateUsersContext} from "./contexts/UpdateUsersContext.jsx";
import {UserRefConnectionContext} from "./contexts/UserRefConnectionContext.jsx";

import {getUserConnected} from "./utils/connection.js";
import {listerUtilisateurs} from "./utils/admin/httpAdmin.js";

function App() {

    const [users, setUsers] = useState([]);
    const [connection, setConnection] = useState(false);
    const [updateUsers, setUpdateUsers] = useState("");
    const [erreur, setErreur] = useState("");
    const [isFetching, setIsFetching] = useState(false);
    const [isCheckingSession, setIsCheckingSession] = useState(true);

    let user = useRef(null);

    // Vérifier si une session existe dans le backend
    useEffect(() => {

        async function verifierSession() {

            try {

                const utilisateur = await getUserConnected();

                if (utilisateur !== null) {
                    user.current = utilisateur;
                    setConnection(true);
                }

            } catch (e) {
                console.error("Erreur de vérification de session :", e);
            } finally {
                setIsCheckingSession(false);
            }
        }

        verifierSession();

    }, []);

    // Charger les utilisateurs
    useEffect(() => {

        async function fetchData() {

            setIsFetching(true);

            try {
                const listeUtilisateurs = await listerUtilisateurs();
                setUsers(listeUtilisateurs);

            } catch (e) {
                setErreur(e.message);

            } finally {
                setIsFetching(false);
            }
        }

        fetchData();

    }, [updateUsers]);

    const gestionPages = () => {

        if (connection) {

            if (user.current?.role === 'admin') {

                return (
                    <SideBar
                        users={users}
                        setUsers={setUsers}
                        isFetching={isFetching}
                        erreur={erreur}
                    />
                );
            }

            return <MenuApp />;
        }

        return <LogIn />;
    };

    // Evite d'afficher le login avant d'avoir vérifié la session
    if (isCheckingSession) {
        return <p>Vérification de la session...</p>;
    }

    return (
        <>
            <CssBaseline />

            <LogStateContext value={{connection, setConnection}}>

                <UserRefConnectionContext value={user}>

                    <UpdateUsersContext value={setUpdateUsers}>

                        {gestionPages()}

                    </UpdateUsersContext>

                </UserRefConnectionContext>

            </LogStateContext>
        </>
    );
}

export default App;
