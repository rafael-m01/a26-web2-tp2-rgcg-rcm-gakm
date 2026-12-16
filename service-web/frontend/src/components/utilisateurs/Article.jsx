import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import {Grid, Stack} from "@mui/material";
import Chip from "@mui/material/Chip";
import {useContext} from "react";
import {InventoryPageContext} from "../../contexts/InventoryPageContext.jsx";

/**
 * Défine l'article dans le frontend
 * @param param0
 * @param param0.id
 * @param param0.titre
 * @param param0.imageSrc
 * @param param0.description
 * @param param0.etat
 * @param param0.unites
 * @param param0.handleRemoveArticle
 * @returns {JSX.Element}
 * @constructor
 */
function Article({id, titre,imageSrc, description,etat, unites, handleRemoveArticle}){

    const currentPage = useContext(InventoryPageContext)


    function handleModifyArticle() {

        currentPage.article.current = {id,titre,imageSrc, description,etat, unites}
        currentPage.setCurrentPage("Modification")
    }

    return (
        <Grid size={4} >
            <Card sx={{ width: 400, height:400, padding: "10px", margin: "inherit"}}>
                <CardMedia
                    sx={{justifyContent: "center", objectFit: "contain"}}
                    component="img"
                    height={180}
                    width={180}
                    image={imageSrc}
                    alt={titre}
                />
                <CardContent>
                    <Typography gutterBottom variant="h5" component="div">
                        {titre}
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary',padding: '10px' }}>
                        {description}
                    </Typography>
                    <Stack direction= "row" spacing={3}>
                        <Chip label={"État: "+ etat} color="success" variant="outlined" />
                        <Chip label={"Unités: " + unites} color="primary" variant="outlined" />
                    </Stack>
                </CardContent>
                <CardActions>
                    <Button size="small" variant="outlined" onClick={handleModifyArticle}>Modifier</Button>
                    <Button size="small" variant="outlined" color="error" onClick={()=>{handleRemoveArticle(id)}}>Retirer</Button>
                </CardActions>
            </Card>
        </Grid>
    );



}export default Article