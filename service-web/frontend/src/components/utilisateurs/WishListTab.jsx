
import Container from "@mui/material/Container";
import Paper from "@mui/material/Paper";
import { Grid, Stack } from "@mui/material";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import Wish from "./Wish.jsx";
import {
    getAllWishes,
    getSearchedWishes,
    removeWishFromUser
} from "../../utils/gestionWishList.js";
import { getUserConnected } from "../../utils/connection.js";
import { useEffect, useState } from "react";

/**
 * Fonction qui gère l'affichage de la liste de wishes disponible pour recherche ( autre que mes wishes)
 * @returns {JSX.Element}
 * @constructor
 */
function WishListTab() {

    const user = getUserConnected();
    const userUuid = user?.uuid;

    const [searchedWishes, setSearchedWishes] = useState([]);
    const [keyword, setKeyword] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // load wishes des autres usagers
    async function loadWishes() {
        try {
            setLoading(true);
            setError("");

            const result = await getAllWishes(userUuid);

            setSearchedWishes(
                (result ?? []).filter(
                    wish => wish.proprietaire !== userUuid
                )
            );

        } catch (error) {
            setError(error.message);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        if (userUuid) {
            loadWishes();
        } else {
            setLoading(false);
        }
    }, [userUuid]);

    // cherche les wishes des autres usagers
    async function handleSearchWish(e) {
        e.preventDefault();

        try {
            setLoading(true);
            setError("");

            const result = keyword.trim()
                ? await getSearchedWishes(userUuid, keyword)
                : await getAllWishes(userUuid);

            setSearchedWishes(
                (result ?? []).filter(
                    wish => wish.proprietaire !== userUuid
                )
            );

        } catch (error) {
            setError(error.message);
        } finally {
            setLoading(false);
        }
    }

    // efface wish
    async function handleRemoveWish(id) {
        try {
            setError("");

            await removeWishFromUser(id);

            setSearchedWishes(previous =>
                previous.filter(wish => wish.uuid !== id)
            );

        } catch (error) {
            setError(error.message);
        }
    }

    return (
        <Container maxWidth="xl">

            <Container maxWidth="sm">
                <Paper
                    elevation={3}
                    sx={{
                        padding: "30px",
                        marginTop: "30%"
                    }}
                >

                    <Stack
                        direction="column"
                        spacing={3}
                        component="form"
                        onSubmit={handleSearchWish}
                    >

                        <h1 style={{ textAlign: "center" }}>
                            Wish des utilisateurs disponibles
                        </h1>

                        <TextField
                            name="keyword"
                            label="Rechercher un wish"
                            variant="outlined"
                            value={keyword}
                            onChange={(e) => setKeyword(e.target.value)}
                        />

                        <Stack direction="row" spacing={4}>
                            <Button
                                variant="contained"
                                type="submit"
                                disabled={loading}
                            >
                                Chercher
                            </Button>
                        </Stack>

                    </Stack>
                </Paper>
            </Container>

            {error && <p>{error}</p>}

            {loading && <p>Chargement des wishes...</p>}

            {!loading && searchedWishes.length > 0 && (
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

                        {searchedWishes.map(wish => (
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

                </Paper>
            )}

            {!loading && searchedWishes.length === 0 && (
                <p style={{ textAlign: "center" }}>
                    Aucun wish disponible.
                </p>
            )}

        </Container>
    );
}

export default WishListTab;
