import {Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle} from "@mui/material";
import Button from "@mui/material/Button";
import Alert from "@mui/material/Alert";

/**
 * Fenêtre de confirmation générique : un titre, un texte, un bouton
 * pour revenir en arrière et un bouton pour confirmer l'action.
 * @param {object} props
 * @param {boolean} props.ouvert affiche ou cache la fenêtre
 * @param {string} props.titre question posée
 * @param {string} props.texte conséquence de l'action
 * @param {string} props.libelleBouton texte du bouton de confirmation
 * @param {string} props.couleurBouton couleur MUI du bouton de confirmation
 * @param {function} props.onConfirmer appelée quand l'utilisateur confirme
 * @param {function} props.onRetour appelée quand l'utilisateur ferme sans confirmer
 * @param {string|null} [props.erreur] message bloquant ; s'il est présent, l'action ne peut pas être confirmée
 * @returns {React.JSX.Element}
 */
export default function ConfirmationDialog({
                                               ouvert,
                                               titre,
                                               texte,
                                               libelleBouton,
                                               couleurBouton,
                                               onConfirmer,
                                               onRetour,
                                               erreur
                                           }) {

    return (
        <Dialog open={ouvert} onClose={onRetour}>
            <DialogTitle>{titre}</DialogTitle>
            <DialogContent>
                {erreur ? <Alert severity="error">{erreur}</Alert> : <DialogContentText>{texte}</DialogContentText>}
            </DialogContent> <DialogActions>
            <Button onClick={onRetour}>Retour</Button>
            {!erreur &&
                <Button variant="contained" color={couleurBouton} onClick={onConfirmer}>{libelleBouton}</Button>}
        </DialogActions>
        </Dialog>
    );
}