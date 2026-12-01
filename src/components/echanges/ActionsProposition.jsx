import Button from '@mui/material/Button';
import Tooltip from '@mui/material/Tooltip';
import Box from '@mui/material/Box';
import {CONTEXTE} from "../../utils/echanges/constantes.js";

/**
 * Boutons d'action d'une proposition en attente :
 * accepter, refuser et contre-proposer dans l'onglet Reçu;
 * modifier et annuler dans l'onglet Envoyé.
 * @param {object} props
 * @param {string} props.contexte une valeur de CONTEXTE
 * @param {function} [props.onAccept]
 * @param {function} [props.onRefuse]
 * @param {function} [props.onContrePropose]
 * @param {function} [props.onModifie]
 * @param {function} [props.onAnnule]
 * @param {boolean} [props.peutAccepter]
 * @param {boolean} [props.peutContreProposer]
 * @returns {React.JSX.Element}
 */
export default function ActionsProposition({contexte, onAccept, onRefuse, onContrePropose,
                                               onModifie, onAnnule, peutAccepter, peutContreProposer}) {
    if (contexte === CONTEXTE.ENVOYE) {
        return (
            <Box sx={{display: 'flex', gap: 1}}>
                <Button variant="outlined" size="small" onClick={onModifie}>Modifier</Button>
                <Button variant="outlined" size="small" color="error" onClick={onAnnule}>Annuler</Button>
            </Box>
        );
    }
    return (
        <Box sx={{display: 'flex', gap: 1}}>
            <Tooltip title={peutContreProposer ? "" : "Vous n'avez pas le droit de contre-proposer"}>
                <span>
                    <Button variant="outlined" size="small" onClick={onContrePropose} disabled={!peutContreProposer}>Contre-proposer</Button>
                </span>
            </Tooltip>
            <Button variant="outlined" size="small" color="error" onClick={onRefuse}>Refuser</Button>
            <Tooltip title={peutAccepter ? "" : "Vous n'avez pas le droit d'accepter"}>
                <span>
                    <Button variant="contained" size="small" color="success" onClick={onAccept} disabled={!peutAccepter}>Accepter</Button>
                </span>
            </Tooltip>
        </Box>
    );
}