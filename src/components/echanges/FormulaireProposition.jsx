import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import Button from '@mui/material/Button';
import InputBase from "@mui/material/InputBase";
import SearchIcon from '@mui/icons-material/Search';
import SelecteurItem from "./SelecteurItem.jsx";
import {useState} from "react";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import Avatar from "@mui/material/Avatar";
import {
    calculerBalance,
    getDestinatairesCourant,
    getUtilisateur
} from "../../utils/echanges/donneesEchanges.js";
import {basculerSelection, couleurCote, formaterBalance, valeursDeDepart} from "../../utils/echanges/echanges.js";
import {FormHelperText, TextField} from "@mui/material";
import {validerContreProposition, validerProposition} from "../../utils/echanges/validationProposition.js";
import {COULEUR} from "../../utils/echanges/constantes.js";
import Chip from '@mui/material/Chip';
import SectionFormulaire from "./SectionFormulaire.jsx";

const TITRES = {
    creation: "Nouvelle proposition",
    contre: "Contre-proposition",
    modification: "Modifier la proposition"
};
const BOUTONS = {
    creation: "Envoyer la proposition",
    contre: "Envoyer la contre-proposition",
    modification: "Enregistrer les modifications"
};

/**
 * Formulaire de proposition, utilisé en trois modes : création,
 * contre-proposition et modification. Valide la proposition avant
 * de la remonter au parent.
 * @param {object} props
 * @param {function} props.onRetour ferme le formulaire sans enregistrer
 * @param {function(object): void} props.onEnvoyer reçoit la proposition validée
 * @param {object[]} props.propositions liste de toutes les propositions
 * @param {'creation'|'contre'|'modification'} [props.mode] mode du formulaire
 * @param {object|null} [props.source] proposition de départ, null en création
 * @param {object|null} props.utilisateurConnecte utilisateur connecté (UsersDTO du serveur)
 * @returns {React.JSX.Element}
 */
export default function FormulaireProposition({onRetour, onEnvoyer, propositions, mode = 'creation', source = null, utilisateurConnecte}) {

    const depart = valeursDeDepart(mode, source);
    const [itemsOffertsSelectionnes, setItemsOffertsSelectionnes] = useState(depart.itemsOfferts);
    const [itemsDemandesSelectionnes, setItemsDemandesSelectionnes] = useState(depart.itemsDemandes);
    const [destinataireId, setDestinataireId] = useState(depart.destinataireId);
    const [description, setDescription] = useState(depart.description);
    const [anchorEl, setAnchorEl] = useState(null);
    const [erreurs, setErreurs] = useState({});

    const ouvert = Boolean(anchorEl);
    const destinataire = getUtilisateur(destinataireId);
    const balance = calculerBalance(itemsOffertsSelectionnes, itemsDemandesSelectionnes);
    const destinataireVerrouille = mode !== 'creation';
    const utilisateurCourantId = utilisateurConnecte?.uuid;

    /** Ajoute ou retire un article de la liste des articles offerts. */
    const toggleItemOffert = (id) => setItemsOffertsSelectionnes((prev) => basculerSelection(prev, id));

    /** Ajoute ou retire un article de la liste des articles demandés. */
    const toggleItemDemande = (id) => setItemsDemandesSelectionnes((prev) => basculerSelection(prev, id));

    /** Sélectionne le destinataire, ferme le menu et vide les articles demandés. */
    const choisirDestinataire = (id) => {
        setAnchorEl(null);
        setDestinataireId(id);
        setItemsDemandesSelectionnes([])
    };

    /** Met à jour la description saisie. */
    const handleDescription = (e) => {
        setDescription(e.target.value)
    }

    /** Valide la proposition selon le mode et retourne les erreurs trouvées. */
    const valider = (nouvelleProposition) => {
        if (mode === 'contre') return validerContreProposition(nouvelleProposition, source, propositions, utilisateurCourantId);
        const autres = mode === 'modification' ? propositions.filter((p) => p.id !== source.id) : propositions;
        return validerProposition(nouvelleProposition, autres, utilisateurCourantId);
    }

    /** Construit la proposition, la valide, puis l'envoie ou affiche les erreurs. */
    const handleEnvoyer = () => {
        const nouvelleProposition = {
            recepteurId: destinataireId,
            itemsOfferts: itemsOffertsSelectionnes,
            itemsDemandes: itemsDemandesSelectionnes,
            description,
            balance
        };
        const resultat = valider(nouvelleProposition);
        if (Object.keys(resultat).length === 0) onEnvoyer(nouvelleProposition);
        else setErreurs(resultat);
    }

    return (
        <Box sx={{padding: 3, display: 'flex', flexDirection: 'column', gap: 3, maxWidth: 900, marginX: 'auto'}}>
            <Box sx={{display: 'flex', alignItems: 'center', gap: 1}}>
                <IconButton onClick={onRetour}><ArrowBackIcon/></IconButton>
                <Typography variant="h6" sx={{fontWeight: 'bold'}}>{TITRES[mode]}</Typography>
            </Box>

            <Box>
                {destinataire ? (
                    <Box
                        onClick={(e) => !destinataireVerrouille && setAnchorEl(e.currentTarget)}
                        sx={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: 1,
                            backgroundColor: '#f2f2f2',
                            border: '1px solid #ddd',
                            borderRadius: '20px',
                            paddingX: 2,
                            paddingY: 0.5,
                            cursor: destinataireVerrouille ? 'default' : 'pointer',
                        }}
                    >
                        <Avatar src={destinataire.avatar} sx={{width: 28, height: 28}}/>
                        <Typography variant="body2" sx={{fontWeight: 'bold'}}>
                            {destinataire.prenom} {destinataire.nom}
                        </Typography>
                        <ChevronRightIcon fontSize="small" sx={{color: COULEUR.TURQUOISE}}/>
                    </Box>
                ) : (
                    <Box sx={{
                        display: 'flex', alignItems: 'center',
                        backgroundColor: '#f2f2f2', border: '1px solid #ddd',
                        borderRadius: '20px', paddingX: 2, paddingY: 0.5,
                    }}>
                        <SearchIcon sx={{color: COULEUR.TURQUOISE, marginRight: 1}}/>
                        <InputBase
                            placeholder="Choisir un destinataire"
                            sx={{width: '22ch'}}
                            onClick={(e) => !destinataireVerrouille && setAnchorEl(e.currentTarget)}
                        />
                    </Box>
                )}

                <Menu anchorEl={anchorEl} open={ouvert} onClose={() => setAnchorEl(null)}>
                    {getDestinatairesCourant(utilisateurCourantId).map((user) => (
                        <MenuItem key={user.id} onClick={() => choisirDestinataire(user.id)}>
                            <Avatar src={user.avatar} sx={{width: 24, height: 24, marginRight: 1}}/>
                            {user.prenom} {user.nom}
                        </MenuItem>
                    ))}
                </Menu>
                {erreurs.destinataire && <FormHelperText error>{erreurs.destinataire}</FormHelperText>}
            </Box>

            <SectionFormulaire titre="Vous offrez" erreur={erreurs.itemsOfferts}>
                <SelecteurItem
                    itemsSelectionnes={itemsOffertsSelectionnes}
                    onToggle={toggleItemOffert}
                    proprietaireId={utilisateurCourantId}
                />
            </SectionFormulaire>

            <SectionFormulaire titre="Vous demandez" erreur={erreurs.itemsDemandes}>
                {destinataireId ? (
                    <SelecteurItem
                        itemsSelectionnes={itemsDemandesSelectionnes}
                        onToggle={toggleItemDemande}
                        proprietaireId={destinataireId}
                    />
                ) : (
                    <Typography variant="body2" color="text.secondary">
                        Choisissez d'abord un destinataire pour voir ses articles.
                    </Typography>
                )}
            </SectionFormulaire>

            <TextField
                onChange={handleDescription}
                label="Description"
                id="description"
                name="description"
                value={description}
                multiline
                fullWidth
                rows={4}
                error={Boolean(erreurs.description)}
                helperText={erreurs.description}
            />

            {erreurs.droit && <FormHelperText error>{erreurs.droit}</FormHelperText>}
            {erreurs.articles && <FormHelperText error>{erreurs.articles}</FormHelperText>}
            <Box
                sx={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2}}>
                <Chip label={`Balance : ${formaterBalance(balance)}`} color={couleurCote(balance)}
                      sx={{fontWeight: 'bold'}}/>
                <Box sx={{display: 'flex', gap: 1}}>
                    <Button onClick={onRetour}>Retour</Button>
                    <Button onClick={handleEnvoyer} variant="contained">{BOUTONS[mode]}</Button>
                </Box>
            </Box>
        </Box>
    );
}