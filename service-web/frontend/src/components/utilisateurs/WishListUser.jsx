
import { useEffect, useState } from "react";

import Container from "@mui/material/Container";
import Paper from "@mui/material/Paper";
import { Grid, Stack } from "@mui/material";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import {addWishToUser, getWishesFromUser, removeWishFromUser} from "../../utils/gestionWishList.js";
import { getUserConnected } from "../../utils/connection.js";
import Wish from "./Wish.jsx";

/**
 * List de wishes de l'utilisateur
 * @returns {JSX.Element}
 * @constructor
 */
function WishListUser() {

    const user = getUserConnected();
    const userUuid = user?.uuid;

    const [wishes, setWishes] = useState([]);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);

    async function loadWishes() {
        try {
            setError("");

            const result = await getWishesFromUser(userUuid);

            setWishes(result ?? []);

        } catch (error) {
            setError(error.message);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        if (userUuid) {
            loadWishes();
        }
    }, [userUuid]);

    async function handleAddWish(e) {
        e.preventDefault();

        const form = e.target;
        const formData = new FormData(form);
        const newWish = Object.fromEntries(formData.entries());

        try {
            setError("");

            await addWishToUser({
                titre: newWish.titre,
                src: newWish.src,
                proprietaire: userUuid
            });

            form.reset();

            await loadWishes();

        } catch (error) {
            setError(error.message);
        }
    }

    async function handleRemoveWish(id) {
        try {
            setError("");

            await removeWishFromUser(id);

            setWishes(previous =>
                previous.filter(wish => wish.uuid !== id)
            );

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

            {loading && <p>Chargement des wishes...</p>}

            {!loading && (
                <Paper
                    elevation={3}
                    sx={{
                        backgroundImage:
                            "linear-gradient(to top, #1976d2, white)",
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
                                handleRemoveWish={handleRemoveWish}
                            />
                        ))}
                    </Grid>

                    {wishes.length === 0 && (
                        <p style={{ textAlign: "center" }}>
                            Vous n'avez aucun wish.
                        </p>
                    )}

                </Paper>
            )}

        </Container>
    );
}

export default WishListUser;
