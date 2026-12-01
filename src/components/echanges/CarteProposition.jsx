import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardActions from '@mui/material/CardActions';
import Chip from '@mui/material/Chip';
import Typography from '@mui/material/Typography';
import Avatar from '@mui/material/Avatar';
import Box from '@mui/material/Box';
import SwapHorizIcon from '@mui/icons-material/SwapHoriz';
import {getItem, getNomComplet, getUtilisateur} from "../../utils/echanges/donneesEchanges.js";
import {adapterPointDeVue, couleurCote, getAutrePartieId} from "../../utils/echanges/echanges.js";
import {AFFICHAGE_STATUT, CONTEXTE, COULEUR, STATUT} from "../../utils/echanges/constantes.js";
import ListeArticles from "./ListeArticles.jsx";
import ActionsProposition from "./ActionsProposition.jsx";

/* ... ta JSDoc actuelle ... */
export default function CarteProposition({proposition, contexte = CONTEXTE.RECU, ...actions}) {
    const {statut, description, propositionOrigineId} = proposition;
    const vue = adapterPointDeVue(proposition, contexte);
    const objetsDonnes = vue.itemsDonnes.map(getItem).filter((item) => item !== null);
    const objetsRecus = vue.itemsRecus.map(getItem).filter((item) => item !== null);
    const autre = getUtilisateur(getAutrePartieId(proposition, contexte));
    const affichage = AFFICHAGE_STATUT[statut];
    const signe = vue.balance > 0 ? "+" : "";
    const estContre = Boolean(propositionOrigineId);

    return (
        <Card variant="outlined" sx={{
            marginBottom: 2,
            borderRadius: 3,
            borderLeft: `8px solid ${estContre ? COULEUR.VIOLET : COULEUR.TURQUOISE}`,
            backgroundColor: estContre ? COULEUR.FOND_VIOLET : COULEUR.FOND_TURQUOISE,
            boxShadow: '0 2px 8px rgba(0, 0, 0, 0.06)'
        }}>
            <CardContent sx={{display: 'flex', flexDirection: 'column', gap: 2}}>
                <Box sx={{display: 'flex', alignItems: 'center', gap: 1.5}}>
                    <Avatar src={autre?.avatar} sx={{width: 40, height: 40}}/>
                    <Box sx={{flexGrow: 1}}>
                        <Typography variant="subtitle1" sx={{fontWeight: 'bold', lineHeight: 1.2}}>
                            {contexte === CONTEXTE.RECU ? "De" : "À"} {getNomComplet(autre?.id)}
                        </Typography>
                        {propositionOrigineId && (
                            <Typography variant="caption" sx={{color: COULEUR.VIOLET, fontWeight: 'bold'}}>
                                Contre-proposition
                            </Typography>
                        )}
                    </Box>
                    <Chip label={affichage.libelle} color={affichage.couleur} size="small"/>
                </Box>

                <Box sx={{display: 'flex', alignItems: 'center', gap: 2, flexWrap: 'wrap'}}>
                    <ListeArticles titre="Vous donnez" items={objetsDonnes}/>
                    <SwapHorizIcon sx={{color: COULEUR.BLEU_ROYAL}}/>
                    <ListeArticles titre="Vous recevez" items={objetsRecus}/>
                </Box>

                {description && (
                    <Typography variant="body2" color="text.secondary" sx={{fontStyle: 'italic'}}>
                        « {description} »
                    </Typography>
                )}
            </CardContent>

            <CardActions sx={{justifyContent: 'space-between', paddingX: 2, paddingBottom: 2, flexWrap: 'wrap', gap: 1}}>
                <Chip label={`Balance : ${signe}${vue.balance} unités`} color={couleurCote(vue.balance)} variant="outlined" size="small"/>
                {statut === STATUT.EN_ATTENTE && <ActionsProposition contexte={contexte} {...actions}/>}
            </CardActions>
        </Card>
    );
}