import { styled} from '@mui/material/styles';
import Box from '@mui/material/Box';
import InputBase from '@mui/material/InputBase';
import PersonSearchIcon from '@mui/icons-material/PersonSearch';
import {useState} from "react";

const Search = styled('div')(({ theme }) => ({
    position: 'relative',
    borderRadius: '10px',
    backgroundColor: 'rgb(191 185 185 / 0.35)',
    backdropFilter: 'blur(25px)',
    WebkitBackdropFilter: 'blur(10px)',

    border: '1px solid rgba(255, 255, 255, 0.5)',
    boxShadow: '0 4px 15px rgba(0, 0, 0, 0.10)',

    width: '100%',
    transition: 'all 0.2s ease',

    '&:hover': {
        backgroundColor: 'rgba(255, 255, 255, 0.45)',
    },

    '&:focus-within': {
        backgroundColor: 'rgba(255, 255, 255, 0.55)',
        boxShadow: '0 4px 20px rgba(0, 0, 0, 0.12)',
    },
}));

const SearchIconWrapper = styled('div')(({ theme }) => ({
    padding: theme.spacing(0, 2),
    height: '100%',
    position: 'absolute',
    pointerEvents: 'none',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
}));

const StyledInputBase = styled(InputBase)(({ theme }) => ({
    color: 'inherit',
    width: '100%',
    fontWeight: 'bold',
    '& .MuiInputBase-input': {
        padding: theme.spacing(1, 1, 1, 0),
        // vertical padding + font size from searchIcon
        paddingLeft: `calc(1em + ${theme.spacing(4)})`,
    },
}));


/**
 * Affiche une barre de recherche pour trouver un utilisateur
 * La recherche est transmise au composant parent à chaque modification
 * du texte saisi. Les valeurs entièrement numériques sont ignorées
 *
 * @param {Function} onRecherche
 * @returns {JSX.Element} La barre de recherche des utilisateurs
 */
export default function SearchBar({onRecherche}) {

    const [texte, setTexte] = useState("")

    const handleChange = (e) =>{
        const valeur = e.target.value

        if (valeur !== ""  && !isNaN(valeur)) return

        setTexte(valeur)
        onRecherche(valeur)
    }

    return (
        <Box sx={{  width:'600px', mb:3, mt:3}}>
            <Search>
                <SearchIconWrapper>
                    <PersonSearchIcon/>
                </SearchIconWrapper>
                <StyledInputBase
                    placeholder="Rechercher un utilisateur…"
                    inputProps={{ 'aria-label': 'search' }}
                    value={texte}
                    onChange={handleChange}
                />
            </Search>
        </Box>
    );
}
