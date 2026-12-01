import Typography from "@mui/material/Typography";
import Chip from "@mui/material/Chip";
import Box from "@mui/material/Box";

/**
 * Titre suivi de la liste des articles sous forme de pastilles.
 * @param {object} props
 * @param {string} props.titre texte affiché au-dessus des pastilles
 * @param {object[]} props.items articles à afficher
 * @returns {React.JSX.Element}
 */
export default function ListeArticles({titre, items}){

    return (
        <Box sx={{flex: 1, minWidth: 140}}>
            <Typography variant="caption" color="text.secondary" sx={{fontWeight: 'bold', textTransform: 'uppercase'}}>
                {titre}
            </Typography>
            <Box sx={{display: 'flex', flexWrap: 'wrap', gap: 0.5, marginTop: 0.5}}>
                {items.map((item) => (
                    <Chip key={item.id} label={`${item.nom} · ${item.point}`} size="small" variant="outlined" sx={{backgroundColor: 'white'}}/>
                ))}
            </Box>
        </Box>
    );
}