import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import {AFFICHAGE_STATUT, FILTRE_TOUS} from "../../utils/echanges/constantes.js";

/**
 * Rangée de pastilles cliquables pour filtrer les propositions par statut.
 * La pastille choisie est pleine, les autres sont seulement contournées.
 * @param {object} props
 * @param {string} props.filtre filtre actif : une valeur de STATUT, ou FILTRE_TOUS
 * @param {function(string): void} props.onChange reçoit le nouveau filtre
 * @returns {React.JSX.Element}
 */
export default function FiltresStatut({filtre, onChange}) {
    const variante = (valeur) => (filtre === valeur ? "filled" : "outlined");
    return (
        <Box sx={{display: 'flex', gap: 1, flexWrap: 'wrap', paddingY: 1.5}}>
            <Chip label="Tous" color="primary" variant={variante(FILTRE_TOUS)}
                  onClick={() => onChange(FILTRE_TOUS)}/>
            {Object.entries(AFFICHAGE_STATUT).map(([statut, {libelle, couleur}]) => (
                <Chip key={statut} label={libelle} color={couleur} variant={variante(statut)}
                      onClick={() => onChange(statut)}/>
            ))}
        </Box>
    );
}