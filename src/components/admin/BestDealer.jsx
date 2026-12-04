import Card from "@mui/material/Card";
import {useEffect, useState} from "react";
import {meilleurDealer} from "../../utils/admin/httpAdmin.js";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
/**
* Affiche le meilleur négociateur
*
* Une carte retournable permet de découvrir le nom du meilleur négociateur
* ainsi que sa cote. Les données sont récupérées depuis le backend.
*
* @returns {JSX.Element} La carte du meilleur négociateur
*/
export default function BestDealer(){

    const [retournee, setRetournee] = useState(false)
    const [isFetching, setIsFetching] =useState(false)
    const [error, setError] = useState("")
    const [meilleur, setMeilleur] = useState(null)

    useEffect(()=>{
        async function fetchData(){
            setIsFetching(true)
            try {
                const resData = await meilleurDealer()
                setMeilleur(resData)
            }catch (e){
                setError(e.message)
            }finally {
                setIsFetching(false)
            }
        }
        fetchData()
    },[])

    return(

        <Box sx={{ perspective: "1000px", width:590, height: 380, marginBottom:1, overflow:"hidden", borderRadius:5 }}>
            <Box onClick={() => setRetournee(!retournee)}
                 sx={{ width: "100%", height:"100%", position:"relative", transformStyle:"preserve-3d",
                     transition: "transform 0.6s", transform: retournee ? "rotateY(180deg)":"none",
                     cursor:"pointer"
            }}>
                <Card sx={{
                    position:"absolute",
                    inset:0, backfaceVisibility:"hidden",
                    display:"flex", flexDirection:"column",
                    alignItems:"center", justifyContent:"center", gap:1,
                    bgcolor:"rgb(216 209 193 / 0.96)"
                }}>
                    <h2>Meilleur négociateur</h2>
                    <p>Touchez pour découvrir</p>
                </Card>
                <Card sx={{
                    position:"absolute", transform:"rotateY(180deg)",
                    inset:0, backfaceVisibility:"hidden", display:"flex", flexDirection:"column",
                    alignItems:"center", justifyContent:"center", gap:1, bgcolor:"rgb(45 97 149 / 0.91)", color:"white"
                }}>
                    <Typography variant="h5" fontWeight="bold">
                        <EmojiEventsIcon sx={{ color: "gold", fontSize: 70 }}/>
                    </Typography>
                    {isFetching ?
                        <h2>Chargement ....</h2>

                        : meilleur ?
                        <>
                            <h2 style={{color:"gold"}}>{meilleur?.nom} {meilleur?.prenom}</h2>
                            <h3 style={{fontSize:24, fontWeight:'bold', color:"gold"}}>Cote : {meilleur?.cote || "N/A"}</h3>
                        </>
                   : <h2 style={{color:"black"}}>Aucune donnee pour le momment</h2> }
                    {error && <h2>{error}</h2>}
                </Card>
            </Box>
        </Box>
    )
}