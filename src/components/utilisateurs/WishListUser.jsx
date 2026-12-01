import {useContext} from "react";
import {getUserConnected} from "../../utils/connection.js";
import Container from "@mui/material/Container";
import Paper from "@mui/material/Paper";
import {Grid, Stack} from "@mui/material";
import Button from "@mui/material/Button";
import {addWishToUser} from "../../utils/gestionWishList.js";
import {UpdateUsersContext} from "../../contexts/UpdateUsersContext.jsx";
import TextField from "@mui/material/TextField";
import Wish from "./Wish.jsx";


function WishListUser(){

    const updateData = useContext(UpdateUsersContext)

    function handleAddWish(e) {
        e.preventDefault()
        const formAddWish = new FormData(e.target)
        const newWish = Object.fromEntries(formAddWish.entries())

        addWishToUser(getUserConnected(),newWish)
        updateData(new String("update"))
    }

    const user = getUserConnected();
    const wishes = user?.wishList ?? [];
    return(


        <Container maxWidth="xl">
            <Container maxWidth="sm" >
                <Paper elevation={3} sx={{padding: "30px", marginTop: "30%"}}>
                    <Stack direction="column" spacing={3} component={"form"} onSubmit={handleAddWish}>
                        <h1 style={{textAlign: "center"}}>Ajouter un Wish: </h1>
                        <TextField name={"titre"}  id="titre" label="Titre" variant="outlined"/>
                        <TextField name={"image"}  id="image" label="Image" variant="outlined" />
                        <Stack direction="row" spacing={4}>
                            <Button variant="contained" type={"submit"} >Ajouter</Button>
                        </Stack>
                    </Stack>
                </Paper>
            </Container>
            <Paper elevation={3} sx={{backgroundImage:"linear-gradient(to top, #1976d2, white)", padding: "30px",marginTop:'20px', paddingBottom: "50px", marginBottom: "30px"}}>
                <Grid container spacing={4} sx={{margin: "inherit", padding: "10px"}}>
                    {wishes.map(wish => <Wish key={wish.id} id={wish.id} imageSrc={wish.image} titre={wish.titre} />)}
                </Grid>
            </Paper>
        </Container>
    );

}export default WishListUser