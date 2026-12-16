
import Container from "@mui/material/Container";
import Paper from "@mui/material/Paper";
import { Grid, Stack } from "@mui/material";
import Button from "@mui/material/Button";
import { getUserConnected } from "../../utils/connection.js";
import Article from "./Article.jsx";
import { useContext, useEffect, useState } from "react";
import { InventoryPageContext } from "../../contexts/InventoryPageContext.jsx";
import {findAllArticlesFromUser, removeArticleFromUser} from "../../utils/gestionArticles.js";

/**
 * Fait la gestion de l'affichage des articles
 * @returns {JSX.Element}
 * @constructor
 */
function Articles() {

    const currentPage = useContext(InventoryPageContext);

    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);

    function handleAddArticlePage() {
        currentPage.setCurrentPage("AddArticle");
    }

    const user = getUserConnected();

    const handleRemoveArticle = async (id) => {

        try {
            await removeArticleFromUser(id);

            setItems(previousItems =>
                previousItems.filter(item => item.uuid !== id)
            );

        } catch (error) {
            console.error("Erreur lors de la suppression :", error);
        }
    };

    useEffect(() => {

        async function getItems() {

            setLoading(true);

            try {
                const response = await findAllArticlesFromUser(user.uuid);
                setItems(response ?? []);
            } catch (error) {
                console.error("Erreur :", error);
            } finally {
                setLoading(false);
            }
        }

        getItems();

    }, [user.uuid]);

    return (
        <Container maxWidth="xl">

            <Paper
                elevation={3}
                sx={{
                    padding: "30px",
                    paddingBottom: "50px",
                    marginTop: "20px",
                    marginBottom: "30px"
                }}
            >
                <Stack direction="row" justifyContent="space-between">
                    <h1>Biens Offerts</h1>

                    <Button
                        variant="contained"
                        onClick={handleAddArticlePage}
                    >
                        Ajouter un Bien
                    </Button>
                </Stack>

                {loading ? (
                    <p>Chargement des articles...</p>
                ) : (
                    <Grid container spacing={4} sx={{ padding: "10px" }}>
                        {items.map(item => (
                            <Article
                                key={item.uuid}
                                id={item.uuid}
                                titre={item.titre}
                                imageSrc={item.src}
                                description={item.description}
                                etat={item.etat}
                                unites={item.unites}
                                handleRemoveArticle={handleRemoveArticle}
                            />
                        ))}
                    </Grid>
                )}

            </Paper>
        </Container>
    );
}

export default Articles;
