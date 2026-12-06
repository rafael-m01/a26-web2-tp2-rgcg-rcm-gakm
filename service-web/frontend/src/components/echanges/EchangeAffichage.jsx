import EchangeAppBar from "./EchangeAppBar.jsx";
import {useEffect, useState} from "react";
import {CircularProgress, Snackbar, Tab, Tabs} from "@mui/material";
import CarteProposition from "./CarteProposition.jsx";
import FormulaireProposition from "./FormulaireProposition.jsx";
import {
    correspondRecherche,
    detailsActivite, getUtilisateurCourant, uuidServeurDe,
} from "../../utils/echanges/donneesEchanges.js";
import {
    correspondStatut,
    TYPES_ACTIVITE
} from "../../utils/echanges/echanges.js";
import {enregistrerActivite, verifierDroit} from "../../utils/admin/httpAdmin.js";
import {CONTEXTE, FILTRE_TOUS, STATUT} from "../../utils/echanges/constantes.js";
import Alert from "@mui/material/Alert";
import {MESSAGES_ALERTE, MESSAGES_CONFIRMATION} from "../../utils/echanges/messagesAlerte.js";
import ConfirmationDialog from "./ConfirmationDialog.jsx";
import Typography from "@mui/material/Typography";
import FiltresStatut from "./FiltresStatut.jsx";
import {
    changerStatutProposition, chargerUtilisateursServeurTemporaire,
    creerProposition, envoyerContreProposition, envoyerModification,
    listerArticles,
    listerPropositions, obtenirCote
} from "../../utils/echanges/apiEchanges.js";
import {getUserConnected} from "../../utils/connection.js";

/**
 * Composant d'affichage principal des échanges
 * gère l'affichage de la vue pour la liste des propositions envoyées/reçues
 * ainsi que la vu de création des propositions
 * @returns {React.JSX.Element}
 */
export default function EchangeAffichage(){

    //Etat pour gérer le changement d'onglet entre Recu et Envoyé
    const [ongletActif, setOngletActif] = useState(CONTEXTE.RECU);

    //Etat pour gérer le rendu du tableau des propositions
    const [propositions, setPropositions] = useState([]);

    const [isFetching, setIsFetching] = useState(true);
    const [erreur, setErreur] = useState(null);

    //Etat pour gérer le changement de vue entre la liste des proposition et la page de création d'une proposition
    const [vueAjout, setVueAjout] = useState('liste')

    const [mode, setMode] = useState('creation');
    const [source, setSource] = useState(null);
    const [recherche, setRecherche] = useState("");
    const [filtreStatut, setFiltreStatut] = useState(FILTRE_TOUS);
    const [alerte, setAlerte] = useState(null);
    const [confirmation, setConfirmation] = useState(null);
    const [cote, setCote] = useState(0);

    // id local (localStorage) : sert aux DROITS
    const idConnecte = getUtilisateurCourant()?.id;

    // TEMPORAIRE : uuid serveur de l'utilisateur connecté, retrouvé par son email
    const uuidServeur = uuidServeurDe(idConnecte);

    //liste des propositions recu par l'utilisateur courant (utilisateur courant = recepteur)
    const propositionsRecues = propositions.filter((proposition) =>
        proposition.recepteurId === uuidServeur
        && correspondRecherche(proposition, recherche, CONTEXTE.RECU)
        && correspondStatut(proposition, filtreStatut));

    //liste des propositions envoyées par l'utilisateur courant (utilisateur courant = proposeur)
    const propositionsEnvoyees = propositions.filter((proposition) =>
        proposition.proposeurId === uuidServeur
        && correspondRecherche(proposition, recherche, CONTEXTE.ENVOYE)
        && correspondStatut(proposition, filtreStatut));

    const connecte = getUserConnected();
    const peutProposer = connecte?.proposer === true;
    const peutContreProposer = connecte?.contreProposer === true;
    const peutAccepter = connecte?.accepte === true;
    const entreeConfirmation = confirmation ? MESSAGES_CONFIRMATION[confirmation.statut] : null;
    const nomConfirmation = confirmation ? detailsActivite(confirmation.proposition, uuidServeur).titre : "";

    /**
     * Affiche la notification correspondant à une action.
     * @param {string} cle mode du formulaire ou nouveau statut
     * @param {string} nom nom de l'autre partie
     */
    const afficherAlerte = (cle, nom) => {
        const entree = MESSAGES_ALERTE[cle];
        setAlerte({gravite: entree.gravite, message: entree.texte(nom)})
    }

    /** Ferme la notification affichée. */
    const fermerAlerte = () => setAlerte(null);

    /**
     * Affiche la fenêtre de confirmation correspondant à un statut.
     * @param {object} proposition
     * @param {string} statut
     */
    const demanderConfirmation = (proposition, statut) => {
        setConfirmation({proposition, statut, erreur: null});
    };

    /** Ferme la demande de confirmation affichée. */
    const fermerConfirmation = () => setConfirmation(null);

    /**
     * Message affiché quand la liste d'un onglet est vide.
     * @param {string} contexte une valeur de CONTEXTE
     * @returns {string}
     */
    const messageListeVide = (contexte) => {
        if (recherche || filtreStatut !== FILTRE_TOUS) return "Aucune proposition ne correspond à ta recherche ou au filtre choisi.";
        return contexte === CONTEXTE.RECU
            ? "Aucune proposition reçue pour l'instant."
            : "Aucune proposition envoyée pour l'instant.";
    };

    /**
     * Change le statut d'une proposition et enregistre l'activité.
     * @param {object} proposition proposition concernée
     * @param {string} nouveauStatut une valeur de STATUT
     */
    const handleButton = async (proposition, nouveauStatut) => {
        try {
            const miseAJour = await changerStatutProposition(proposition.id, nouveauStatut, uuidServeur);
            setPropositions((anciennes) =>
                anciennes.map((p) => (p.id === miseAJour.id ? miseAJour : p)));
            // Le serveur a pu changer le propriétaire des articles (acceptation) : on recharge le cache
            await listerArticles();
            setCote(await obtenirCote(uuidServeur));
            const details = detailsActivite(proposition, uuidServeur);
            enregistrerActivite(idConnecte, TYPES_ACTIVITE[nouveauStatut], details);
            afficherAlerte(nouveauStatut, details.titre);
        } catch (e) {
            setAlerte({ gravite: "error", message: e.message });
        }
    };

    /**
     * Accepte une proposition reçue : vérifie le droit d'accepter et la
     * disponibilité des articles, puis transfère les articles et change le statut.
     * Si un article n'est plus disponible, affiche un message et ne change rien.
     * @param {object} proposition proposition à accepter
     */
    const accepter = (proposition) => {
        if (!peutAccepter) return;
        return handleButton(proposition, STATUT.ACCEPTE);
    };

    /** Exécute l'action confirmée (accepter, refuser ou annuler), puis ferme la fenêtre. */
    const confirmer = async () => {
        const { proposition, statut } = confirmation;
        if (statut === STATUT.ACCEPTE) await accepter(proposition);
        else await handleButton(proposition, statut);
        fermerConfirmation();
    };

    /**
     * permet d'ouvrir le formulaire de création d'une proposition ou d'une contre-proposition
     * ou de modifier une proposition déjà présente
     * sans argument le formulaire s'ouvre pour une nouvelle proposition
     * @param {string} nouveauMode 'creation', 'contre' ou 'modification'
     * @param {object} proposition
     */
    const ouvrirFormulaire = (nouveauMode = 'creation', proposition = null) =>{
        setMode(nouveauMode);
        setSource(proposition);
        setVueAjout('creation');
    }

    /**
     * permet de fermer le formulaire de création d'une proposition ou d'une contre-proposition
     */
    const fermerFormulaire = () =>{
        setMode('creation');
        setSource(null);
        setVueAjout('liste');
    }

    /**
     * permet de valider le formulaire de création et d'envoyer la nouvelle proposition
     * ou contre-proposition dans la liste
     * tout en revenant à la vue des propositions envoyées
     * @param {object} newProposition
     */
    const handleEnvoyer = async (newProposition) => {
        try {
            if (mode === "creation") {
                const creee = await creerProposition({
                    ...newProposition,
                    proposeurId: uuidServeur,
                    recepteurId: uuidServeurDe(newProposition.recepteurId),
                });
                setPropositions((anciennes) => [creee, ...anciennes]);
            } else if (mode === "modification") {
                const modifiee = await envoyerModification(source.id, newProposition, uuidServeur);
                setPropositions((anciennes) => anciennes.map((p) => (p.id === modifiee.id ? modifiee : p)));
            } else {
                await envoyerContreProposition(source.id, newProposition, uuidServeur);
                setPropositions(await listerPropositions(uuidServeur));
            }
            const details = detailsActivite({ ...newProposition, proposeurId: uuidServeur }, uuidServeur);
            enregistrerActivite(idConnecte, TYPES_ACTIVITE[mode], details);
            fermerFormulaire();
            setOngletActif(CONTEXTE.ENVOYE);
            afficherAlerte(mode, details.titre);
        } catch (e) {
            setAlerte({ gravite: "error", message: e.message });
        }
    };

    useEffect(() => {
        async function charger() {
            try {
                // TEMPORAIRE : pont ids locaux ↔ uuids serveur
                await chargerUtilisateursServeurTemporaire();
                await listerArticles();
                const uuid = uuidServeurDe(idConnecte);
                setPropositions(await listerPropositions(uuid));
                setCote(await obtenirCote(uuid));
            } catch (e) {
                setErreur(e.message);
            } finally {
                setIsFetching(false);
            }
        }
        charger();
    }, [idConnecte]);

    return(
        <>
            {isFetching && <CircularProgress />}
            {erreur && <Alert severity="error">{erreur}</Alert>}
            {
                vueAjout === 'liste'?(
                    // VUE LISTE DE PROPOSITION
                    <>
                        <EchangeAppBar
                            peutProposer={peutProposer}
                            onAjouter={() => ouvrirFormulaire()}
                            recherche={recherche}
                            onRecherche={setRecherche}
                            cote={cote}
                        />

                        <Tabs value={ongletActif} onChange={(e, newValue) => setOngletActif(newValue)}>
                            <Tab label={`Reçu (${propositionsRecues.length})`} value={CONTEXTE.RECU}/>
                            <Tab label={`Envoyé (${propositionsEnvoyees.length})`} value={CONTEXTE.ENVOYE}/>
                        </Tabs>

                        <FiltresStatut filtre={filtreStatut} onChange={setFiltreStatut}/>

                        {ongletActif === CONTEXTE.RECU ? (

                            //Liste des propositions Recues
                            <div>
                                {propositionsRecues.length === 0 && (
                                    <Typography variant="body2" color="text.secondary" sx={{textAlign: 'center', marginTop: 4}}>
                                        {messageListeVide(CONTEXTE.RECU)}
                                    </Typography>
                                )}
                                {propositionsRecues.map((proposition) =>(
                                    <CarteProposition
                                        key={proposition.id}
                                        proposition={proposition}
                                        contexte={CONTEXTE.RECU}
                                        onAccept={() => demanderConfirmation(proposition, STATUT.ACCEPTE)}
                                        onRefuse={() => demanderConfirmation(proposition, STATUT.REFUSE)}
                                        onContrePropose={() => ouvrirFormulaire('contre', proposition)}
                                        peutContreProposer={peutContreProposer}
                                        peutAccepter={peutAccepter}
                                    />
                                ))}
                            </div>
                        ) : (

                            //Liste des propositions envoyées
                            <div>
                                {propositionsEnvoyees.length === 0 && (
                                    <Typography variant="body2" color="text.secondary" sx={{textAlign: 'center', marginTop: 4}}>
                                        {messageListeVide(CONTEXTE.ENVOYE)}
                                    </Typography>
                                )}
                                {propositionsEnvoyees.map((proposition) =>(
                                    <CarteProposition
                                        key={proposition.id}
                                        proposition={proposition}
                                        contexte={CONTEXTE.ENVOYE}
                                        onAnnule={() => demanderConfirmation(proposition, STATUT.ANNULE)}
                                        onModifie={() => ouvrirFormulaire('modification', proposition)}
                                    />
                                ))}
                            </div>
                        )}
                    </>
                ) : (

                    //VUE CREATION D'UNE PROPOSITION
                    <FormulaireProposition
                        onRetour={fermerFormulaire}
                        onEnvoyer={handleEnvoyer}
                        propositions={propositions}
                        mode={mode}
                        source={source}
                    />
                )}
            <ConfirmationDialog
                ouvert={Boolean(confirmation)}
                titre={entreeConfirmation?.titre}
                texte={entreeConfirmation?.texte(nomConfirmation)}
                libelleBouton={entreeConfirmation?.bouton}
                couleurBouton={entreeConfirmation?.couleur}
                onConfirmer={confirmer}
                onRetour={fermerConfirmation}
                erreur={confirmation?.erreur}
            />
            <Snackbar open={Boolean(alerte)} autoHideDuration={4000} onClose={fermerAlerte}
                      anchorOrigin={{vertical: 'bottom', horizontal: 'center'}}>
                <Alert severity={alerte?.gravite} variant="filled" onClose={fermerAlerte}>
                    {alerte?.message}
                </Alert>
            </Snackbar>
        </>
    );
}