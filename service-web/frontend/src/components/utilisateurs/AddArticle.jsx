import Container from "@mui/material/Container";
import {Paper, Stack} from "@mui/material";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import {addArticleToUser} from "../../utils/gestionArticles.js";
import {getUserConnected} from "../../utils/connection.js";
import {useContext} from "react";
import {InventoryPageContext} from "../../contexts/InventoryPageContext.jsx";


/**
 * function utilisé pour ajouter des articles, gere le formulaire
 * @returns {JSX.Element}
 * @constructor
 */
function AddArticle(){

    const currentPage = useContext(InventoryPageContext)

    async function handleAddArticle(e) {

        e.preventDefault();

        const formAddArticle = new FormData(e.target);
        const newArticle = Object.fromEntries(formAddArticle.entries());

        newArticle.proprietaire = getUserConnected().uuid;
        newArticle.unites = Number(newArticle.unites);

        try {
            await addArticleToUser(newArticle);

            currentPage.setCurrentPage("Articles");

        } catch (error) {
            console.error("Erreur lors de l'ajout :", error);
        }
        currentPage.setCurrentPage("Articles")
    }

    function handleArticlesPage() {
        currentPage.setCurrentPage("Articles")
    }

    return(
        <Container maxWidth="sm">
            <Paper elevation={3} sx={{padding: "30px", marginTop: "30%"}}>
                <Stack direction="column" spacing={3} component={"form"} onSubmit={handleAddArticle}>
                    <h1 style={{textAlign: "center"}}>Ajouter un Bien: </h1>
                    <TextField name={"titre"}  id="titre" label="Titre" variant="outlined"/>
                    <TextField name={"src"}  id="src" label="src" variant="outlined" />
                    <TextField name={"description"}  id="description" label="Description" variant="outlined"/>
                    <TextField name={"etat"}  id="etat" label="État" variant="outlined" />
                    <TextField name={"unites"}  id="unites" label="Unités" variant="outlined" />
                    <Stack direction="row" spacing={4}>
                        <Button variant="contained" type={"submit"} >Ajouter</Button>
                        <Button variant="contained" color="error" onClick={handleArticlesPage} >Annuler</Button>
                    </Stack>
                </Stack>
            </Paper>
        </Container>
    );

}export default AddArticle