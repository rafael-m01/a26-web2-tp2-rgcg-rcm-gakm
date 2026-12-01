import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import CardActionArea from '@mui/material/CardActionArea';
import AssignmentIndIcon from '@mui/icons-material/AssignmentInd';
import AssignmentTurnedInIcon from '@mui/icons-material/AssignmentTurnedIn';
import SummarizeIcon from '@mui/icons-material/Summarize';
import Box from "@mui/material/Box";


/**
 * Affiche les statistiques principales de l'application
 * Il présente le nombre d'utilisateurs, d'administrateurs et d'activités
 * sous forme de cartes avec une icône, un libellé et une valeur
 *
 * @param {Object} stats  Objet contenant les valeurs des différentes statistiques
 * @returns {JSX.Element} Les cartes de statistiques
 */
export default function StatsCard({stats}) {

    const libelles = {
        findUsers: "Utilisateurs",
        findAdmins: "Administrateurs",
        nbActivitesAujourdhui: "Activités"
    }

    return (
        <>
            <Box
                sx={{
                    display: 'flex',
                    gap: 3,
                    flexWrap: 'nowrap',
                    width:'100%',
                    alignItems:'center',
                    marginTop:5,
                    justifyContent:'space-between'
                }}
            >
                {Object.entries(stats).map(([cle, valeur]) => (
                    <Card sx={{ width: 345,height:'90%', margin:1, borderRadius:8, textAlign:'center',
                        backgroundColor: 'rgb(241 239 239 / 0.74)'}}
                          key={cle} className='card-stat'>
                        <CardActionArea>
                            <CardContent sx={{display:'flex', textAlign:'center',gap:4, color:'dodgerblue'}}>
                                {cle === 'findUsers' ?  <AssignmentIndIcon sx={{ verticalAlign: 'middle', fontSize:40}}/> :
                                    cle === 'findAdmins' ? <AssignmentTurnedInIcon sx={{ verticalAlign: 'middle', fontSize:40 }}/>
                                        : <SummarizeIcon sx={{ verticalAlign: 'middle', fontSize:40 }}/>}
                                <Typography variant="h5"
                                            style={{fontWeight:'bold', fontSize:24}}>
                                    {libelles[cle]}
                                </Typography>
                            </CardContent>
                            <CardContent>
                                <Typography variant="h2" style={{fontWeight:'bold'}}>
                                    {valeur}
                                </Typography>
                            </CardContent>
                        </CardActionArea>
                    </Card>
                ))}
            </Box>
        </>
    );
}
