import Card from "@mui/material/Card";
import CardMedia from "@mui/material/CardMedia";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import CardActions from "@mui/material/CardActions";
import Button from "@mui/material/Button";
import {removeWishFromUser} from "../../utils/gestionWishList.js";
import {useContext} from "react";
import {UpdateUsersContext} from "../../contexts/UpdateUsersContext.jsx";
import {Grid} from "@mui/material";
import {WishOtherUserContext} from "../../contexts/WishOtherUserContext.jsx";


function Wish({id, imageSrc, titre}){

    const updateData = useContext(UpdateUsersContext)
    const wishOtherUser = useContext(WishOtherUserContext)

    function handleRemoveWish(){

        removeWishFromUser(id)
        updateData(new String("update"))
    }


    function handleContactUser() {

    }

    return(
        <Grid size={12}>
            <Card
                sx={{
                    width: "inherit",
                    height: 160,
                    padding: "10px",
                    margin: "inherit",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 2
                }}
            >

                <CardMedia
                    component="img"
                    image={imageSrc}
                    alt={titre}
                    sx={{
                        width: 150,
                        height: 150,
                        objectFit: "contain",
                        flexShrink: 0
                    }}
                />


                <CardContent sx={{ flexGrow: 1, textAlign: "center", padding: 0 }}>
                    <Typography gutterBottom variant="h5" component="div" sx={{ margin: 0 }}>
                        {titre}
                    </Typography>
                </CardContent>


                <CardActions sx={{ padding: 0, flexShrink: 0 }}>
                    {wishOtherUser.current ? <Button size="large" variant="outlined" onClick={handleRemoveWish}>
                        Contacter Usager
                    </Button> : <Button size="large" variant="outlined" color="error" onClick={handleContactUser}>
                        Retirer
                    </Button>}

                </CardActions>
            </Card>
        </Grid>

    );


} export default Wish