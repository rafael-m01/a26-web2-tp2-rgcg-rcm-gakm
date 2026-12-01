import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardActionArea from "@mui/material/CardActionArea";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";

export default function Settings(){
    return(
        <>
            <Box
                sx={{
                    display: 'flex',
                    gap: 3,
                    flexWrap: 'nowrap',
                    width:'100%',
                    alignItems:'center',
                    marginTop:5,
                    justifyContent:'space-between',
                    backgroundColor: 'rgb(241 239 239 / 0.55)', color:'white'
                }}
            >
                    <Card sx={{ width: 'auto',height:'90%', margin:26, borderRadius:8, textAlign:'center',
                        backgroundColor: 'rgb(184 179 179 / 0.55)', }} className='card-stat'>
                        <CardActionArea>
                            <CardContent>
                                <Typography variant="h3" style={{fontWeight:'bold', color:'dodgerblue'}}>
                                   Options indisponible pour le moment !!!
                                </Typography>
                            </CardContent>
                        </CardActionArea>
                    </Card>
            </Box>
        </>
    )
}