
import Card from "@mui/material/Card";
import CardMedia from "@mui/material/CardMedia";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import CardActions from "@mui/material/CardActions";
import Button from "@mui/material/Button";
import { Grid } from "@mui/material";

import { removeWishFromUser } from "../../utils/gestionWishList.js";
import { getUserConnected } from "../../utils/connection.js";

import { useContext } from "react";
import { UpdateUsersContext } from "../../contexts/UpdateUsersContext.jsx";

function Wish({ id, imageSrc, titre, proprietaire }) {

    const updateData = useContext(UpdateUsersContext);

    const user = getUserConnected();

    const isOwner = user?.uuid === proprietaire;

    async function handleRemoveWish() {
        try {
            await removeWishFromUser(id);

            updateData(new String("update"));

        } catch (error) {
            console.error(error);
        }
    }

    function handleContactUser() {

        console.log("Contacter le propriétaire :", proprietaire);
    }

    return (
        <Grid size={12}>

            <Card
                sx={{
                    width: "inherit",
                    height: 160,
                    padding: "10px",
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

                <CardContent sx={{
                    flexGrow: 1,
                    textAlign: "center",
                    padding: 0
                }}>

                    <Typography variant="h5" component="div">
                        {titre}
                    </Typography>

                </CardContent>

                <CardActions sx={{ padding: 0, flexShrink: 0 }}>

                    {isOwner ? (
                        <Button
                            size="large"
                            variant="outlined"
                            color="error"
                            onClick={handleRemoveWish}
                        >
                            Retirer
                        </Button>
                    ) : (
                        <Button
                            size="large"
                            variant="outlined"
                            onClick={handleContactUser}
                        >
                            Contacter Usager
                        </Button>
                    )}

                </CardActions>

            </Card>

        </Grid>
    );
}

export default Wish;
