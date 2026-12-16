
import TextField from '@mui/material/TextField';
import Button from "@mui/material/Button";
import { Paper, Stack } from "@mui/material";
import Container from "@mui/material/Container";
import { useContext, useState } from "react";

import { LogStateContext } from "../../contexts/LogStateContext.jsx";
import { setUserConnected, findUser } from "../../utils/connection.js";
import { UserRefConnectionContext } from "../../contexts/UserRefConnectionContext.jsx";

/**
 * Composant responsable pour la connexion de L'usager
 * @returns {JSX.Element}
 * @constructor
 */
function LogIn() {

    const connection = useContext(LogStateContext);
    let user = useContext(UserRefConnectionContext);

    const [error, setError] = useState("");

    async function handleAttemptConnection(event) {

        event.preventDefault();
        setError("");

        const formUtilisateur = new FormData(event.target);

        const email = formUtilisateur.get('email');
        const password = formUtilisateur.get('password');

        try {

            const userFound = await findUser(email, password);


            user.current = userFound;

            setUserConnected(userFound);


            connection.setConnection(true);

        } catch (error) {

            console.error(error);
            setError("Adresse courriel ou mot de passe invalide.");

        }
    }

    return (
        <Container maxWidth="sm">
            <Paper elevation={3} sx={{ padding: "30px", marginTop: "50%" }}>

                <Stack
                    direction="column"
                    spacing={3}
                    component="form"
                    onSubmit={handleAttemptConnection}
                >

                    <h1 style={{ textAlign: "center" }}>
                        N'importe Quoi
                    </h1>

                    <TextField
                        name="email"
                        id="email"
                        label="Adresse Courriel"
                        variant="outlined"
                        required
                    />

                    <TextField
                        name="password"
                        id="password"
                        label="Mot de Passe"
                        type="password"
                        variant="outlined"
                        required
                    />

                    {error && (
                        <p style={{ color: "red" }}>
                            {error}
                        </p>
                    )}

                    <Button variant="contained" type="submit">
                        Se Connecter
                    </Button>

                </Stack>

            </Paper>
        </Container>
    );
}

export default LogIn;
