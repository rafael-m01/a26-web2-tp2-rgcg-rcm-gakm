import {useContext} from "react";
import {addArticleToUser, modifyArticleFromUser} from "../../utils/gestionArticles.js";
import {getUserConnected} from "../../utils/connection.js";
import Container from "@mui/material/Container";
import {Paper, Stack} from "@mui/material";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import {InventoryPageContext} from "../../contexts/InventoryPageContext.jsx";


/**
 * Composant pour modifier un Article
 * @returns {JSX.Element}
 * @constructor
 */
function Modification(){

    const currentPage = useContext(InventoryPageContext)


    function handleArticlesPage() {
        currentPage.setCurrentPage("Articles")
    }

    async function handleModifyArticle(e) {

        e.preventDefault();

        const formData = new FormData(e.target);
        const modifiedArticle = Object.fromEntries(formData.entries());

        modifiedArticle.proprietaire = getUserConnected().uuid;
        modifiedArticle.unites = Number(modifiedArticle.unites);

        try {

            await modifyArticleFromUser(
                modifiedArticle,
                currentPage.article.current.id
            );

            currentPage.setCurrentPage("Articles");

        } catch (error) {
            console.error("Erreur lors de la modification :", error);
        }
        currentPage.setCurrentPage("Articles")
    }

    return(
        <Container maxWidth="sm">
            <Paper elevation={3} sx={{padding: "30px", marginTop: "30%"}}>
                <Stack direction="column" spacing={3} component={"form"} onSubmit={handleModifyArticle}>
                    <h1 style={{textAlign: "center"}}>Modifier un Bien: </h1>
                    <TextField name={"titre"}  id="titre" label="Titre" defaultValue={currentPage.article.current.titre} variant="outlined"/>
                    <TextField name={"src"}  id="src" label="src" defaultValue={currentPage.article.current.imageSrc} variant="outlined" />
                    <TextField name={"description"}  id="description" defaultValue={currentPage.article.current.description} label="Description" variant="outlined"/>
                    <TextField name={"etat"}  id="etat" label="État" defaultValue={currentPage.article.current.etat} variant="outlined" />
                    <TextField name={"unites"}  id="unites" label="Unités" defaultValue={currentPage.article.current.unites} variant="outlined" />
                    <Stack direction="row" spacing={4}>
                        <Button variant="contained" type={"submit"} >Modifier</Button>
                        <Button variant="contained" color="error" onClick={handleArticlesPage} >Annuler</Button>
                    </Stack>
                </Stack>
            </Paper>
        </Container>
    );
}export default Modification