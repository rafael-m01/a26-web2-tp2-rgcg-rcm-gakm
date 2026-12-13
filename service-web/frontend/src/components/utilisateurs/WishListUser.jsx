
import { useContext, useEffect, useState } from "react";

import Container from "@mui/material/Container";
import Paper from "@mui/material/Paper";
import { Grid, Stack } from "@mui/material";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";

import {
    addWishToUser,
    getWishesFromUser
} from "../../utils/gestionWishList.js";

import { getUserConnected } from "../../utils/connection.js";
import { UpdateUsersContext } from "../../contexts/UpdateUsersContext.jsx";

import Wish from "./Wish.jsx";

function WishListUser() {

    const updateData = useContext(UpdateUsersContext);

    const user = getUserConnected();

    const [wishes, setWishes] = useState([]);
    const [error, setError] = useState("");

    async function loadWishes() {
        try {
            const result = await getWishesFromUser(user.uuid);
            setWishes(result ?? []);
        } catch (error) {
            setError(error.message);
        }
    }

    useEffect(() => {
        if (user?.uuid) {
            loadWishes();
        }
    }, [updateData]);

    async function handleAddWish(e) {
        e.preventDefault();

        const formAddWish = new FormData(e.target);
        const newWish = Object.fromEntries(formAddWish.entries());

        try {
            await addWishToUser({
                titre: newWish.titre,
                src: newWish.src,
                proprietaire: user.uuid
            });

            e.target.reset();

            await loadWishes();

            updateData(new String("update"));

        } catch (error) {
            setError(error.message);
        }
    }

    return (
        <Container maxWidth="xl">

            <Container maxWidth="sm">
                <Paper elevation={3} sx={{
                    padding: "30px",
                    marginTop: "30%"
                }}>

                    <Stack
                        direction="column"
                        spacing={3}
                        component="form"
                        onSubmit={handleAddWish}
                    >

                        <h1 style={{ textAlign: "center" }}>
                            Ajouter un Wish
                        </h1>

                        <TextField
                            name="titre"
                            label="Titre"
                            variant="outlined"
                            required
                        />

                        <TextField
                            name="src"
                            label="URL de l'image"
                            variant="outlined"
                            required
                        />

                        <Button variant="contained" type="submit">
                            Ajouter
                        </Button>

                    </Stack>
                </Paper>
            </Container>

            {error && <p>{error}</p>}

            <Paper
                elevation={3}
                sx={{
                    backgroundImage: "linear-gradient(to top, #1976d2, white)",
                    padding: "30px",
                    marginTop: "20px",
                    paddingBottom: "50px",
                    marginBottom: "30px"
                }}
            >

                <Grid container spacing={4}>
                    {wishes.map(wish => (
                        <Wish
                            key={wish.uuid}
                            id={wish.uuid}
                            imageSrc={wish.src}
                            titre={wish.titre}
                            proprietaire={wish.proprietaire}
                        />
                    ))}
                </Grid>

            </Paper>

        </Container>
    );
}

export default WishListUser;
