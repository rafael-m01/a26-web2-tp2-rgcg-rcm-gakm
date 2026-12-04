import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import InputBase from '@mui/material/InputBase';
import SearchIcon from '@mui/icons-material/Search';
import AddIcon from '@mui/icons-material/Add';
import Button from '@mui/material/Button';
import Tooltip from "@mui/material/Tooltip";
import {COULEUR} from "../../utils/echanges/constantes.js";
import {couleurCote} from "../../utils/echanges/echanges.js";
import Chip from "@mui/material/Chip";

/**
 * Barre du haut de la liste des propositions : titre, cote de l'utilisateur,
 * recherche par nom et bouton de nouvelle proposition.
 * @param {object} props
 * @param {function} props.onAjouter ouvre le formulaire de création
 * @param {string} props.recherche texte de recherche saisi
 * @param {function(string): void} props.onRecherche reçoit le nouveau texte
 * @param {boolean} props.peutProposer droit de créer une proposition
 * @param {number} props.cote cote de l'utilisateur courant
 * @returns {React.JSX.Element}
 */
export default function EchangeAppBar({onAjouter, recherche, onRecherche, peutProposer, cote}) {
    return (
        <Box sx={{
            marginTop: '20px',
            paddingX: {xs: 2, sm: 3},
            paddingY: 2,
            display: 'flex',
            alignItems: 'center',
            // En vue étroite, les éléments passent à la ligne au lieu de déborder
            flexWrap: 'wrap',
            gap: 2,
            borderBottom: `3px solid ${COULEUR.BLEU_ROYAL}`,
        }}>
            <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: 'bold', letterSpacing: '0.5px' }}>
                PROPOSITIONS
            </Typography>

            <Chip label={`Cote : ${cote} unités`} color={couleurCote(cote)} sx={{fontWeight: 'bold'}} />

            <Box sx={{
                display: 'flex',
                alignItems: 'center',
                backgroundColor: '#f2f2f2',
                border: '1px solid #ddd',
                borderRadius: '20px',
                paddingX: 2,
                paddingY: 0.5,
                // Pleine largeur sur téléphone, taille fixe à partir des tablettes
                flex: {xs: '1 1 100%', sm: '0 1 auto'},
                minWidth: 0,
            }}>
                <SearchIcon sx={{ color: COULEUR.TURQUOISE, marginRight: 1 }} />
                <InputBase
                    placeholder="Rechercher un nom ou un article..."
                    sx={{ width: {xs: '100%', sm: '22ch'} }}
                    name="recherche"
                    value={recherche}
                    onChange={(e) => onRecherche(e.target.value)}
                />
            </Box>

            <Tooltip title={peutProposer ? "" : "Vous n’avez pas le droit de proposer"}>
                <span>
                    <Button
                        variant="contained"
                        startIcon={<AddIcon />}
                        sx={{
                            backgroundColor: COULEUR.VIOLET,
                            fontWeight: 'bold',
                            borderRadius: '20px',
                            textTransform: 'none',
                            '&:hover': { backgroundColor: COULEUR.VIOLET_FONCE },
                            '&.Mui-disabled': { backgroundColor: '#e0e0e0', color: '#9e9e9e' },
                        }}
                        onClick={onAjouter}
                        disabled={!peutProposer}
                    >
                Nouvelle proposition
            </Button>
                </span>
            </Tooltip>
        </Box>
    );
}