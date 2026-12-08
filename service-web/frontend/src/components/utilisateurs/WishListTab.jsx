import Container from "@mui/material/Container";
import Paper from "@mui/material/Paper";
import {Grid, Stack} from "@mui/material";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import Wish from "./Wish.jsx";
import {getAllWishes, getSearchedWishes} from "../../utils/gestionWishList.js";
import {getUserConnected} from "../../utils/connection.js";
import {useState} from "react";

function WishListTab(){

    const [searchedWishes, setSearchedWishes] = useState(getAllWishes(getUserConnected()))

    function handleSearchWish(e) {
        e.preventDefault()
        const formSearch = new FormData(e.target)
        const result = getSearchedWishes(getUserConnected(),formSearch.get("Rechercher Wish"))


        setSearchedWishes([...result])
    }
    const wishes = searchedWishes ?? [];
    return(
        <>
            <Container maxWidth="xl">
                <Container maxWidth="sm" >
                    <Paper elevation={3} sx={{padding: "30px", marginTop: "30%"}}>
                        <Stack direction="column" spacing={3} component={"form"} onSubmit={handleSearchWish}>
                            <h1 style={{textAlign: "center"}}>Wish Des Utilisateurs Disponible: </h1>
                            <TextField name={"Rechercher Wish"}  id="image" label="Rechercher Wish" variant="outlined" />
                            <Stack direction="row" spacing={4}>
                                <Button variant="contained" type={"submit"} >Chercher</Button>
                            </Stack>
                        </Stack>
                    </Paper>

                </Container>
                {wishes?.length > 0 && <Paper elevation={3} sx={{backgroundImage:"linear-gradient(to top, #1976d2, white)", padding: "30px",marginTop:'20px', paddingBottom: "50px", marginBottom: "30px"}}>
                    <Grid container spacing={4} sx={{margin: "inherit", padding: "10px"}}>
                        {wishes.map(wish => (<Wish key={wish.id} id={wish.id} imageSrc={wish.image} titre={wish.titre} />))}
                    </Grid>
                </Paper>}
            </Container>
        </>
    );

}export default WishListTab