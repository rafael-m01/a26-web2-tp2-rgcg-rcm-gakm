import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import FormHelperText from '@mui/material/FormHelperText';

/**
 * Cadre d'une section du formulaire : un titre, un contenu
 * et, s'il y a lieu, le message d'erreur de la section.
 * @param {object} props
 * @param {string} props.titre titre affiché en haut du cadre
 * @param {string} [props.erreur] message d'erreur de la section
 * @param {React.ReactNode} props.children contenu de la section
 * @returns {React.JSX.Element}
 */
export default function SectionFormulaire({titre, erreur, children}) {
    return (
        <Paper variant="outlined" sx={{padding: 2, borderRadius: 3, borderColor: erreur ? 'error.main' : 'divider'}}>
            <Typography variant="caption" color="text.secondary"
                        sx={{fontWeight: 'bold', textTransform: 'uppercase', display: 'block', marginBottom: 1}}>
                {titre}
            </Typography>
            {children}
            {erreur && <FormHelperText error>{erreur}</FormHelperText>}
        </Paper>
    );
}