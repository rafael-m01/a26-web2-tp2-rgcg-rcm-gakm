
import Container from "@mui/material/Container";
import Paper from "@mui/material/Paper";
import { Grid, Stack } from "@mui/material";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import Wish from "./Wish.jsx";

import {
    getAllWishes,
    getSearchedWishes
} from "../../utils/gestionWishList.js";

import { getUserConnected } from "../../utils/connection.js";

import {useContext, useEffect, useState} from "react";
import {UpdateUsersContext} from "../../contexts/UpdateUsersContext.jsx";

function WishListTab() {

    const [searchedWishes, setSearchedWishes] = useState([]);
    const [keyword, setKeyword] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const updateData = useContext(UpdateUsersContext);

    const user = getUserConnected();

    useEffect(() => {
        async function loadWishes() {
            try {
                const result = await getAllWishes(user.uuid);
                setSearchedWishes(result ?? []);
            } catch (error) {
                setError(error.message);
            } finally {
                setLoading(false);
            }
        }

        if (user?.uuid) {
            loadWishes();
        }
    }, [updateData]);

    async function handleSearchWish(e) {
        e.preventDefault();

        try {
            setLoading(true);
            setError("");

            const result = keyword.trim()
                ? await getSearchedWishes(user.uuid, keyword)
                : await getAllWishes(user.uuid);

            setSearchedWishes(result ?? []);

        } catch (error) {
            setError(error.message);
        } finally {
            setLoading(false);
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
                            <Button variant="contained" type="submit">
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
                        backgroundImage: "linear-gradient(to top, #1976d2, white)",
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
