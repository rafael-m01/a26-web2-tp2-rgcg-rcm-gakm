import { styled } from '@mui/material/styles';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell, { tableCellClasses } from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import SearchBar from "./SearchBar.jsx";
import Box from "@mui/material/Box";
import IconButton from "@mui/material/IconButton";
import VerifiedIcon from '@mui/icons-material/Verified';
import PersonIcon from '@mui/icons-material/Person';
import PersonRemoveIcon from '@mui/icons-material/PersonRemove';
import {Dialog, DialogTitle, DialogContent, DialogActions, Button} from "@mui/material"
import Alert from "@mui/material/Alert";

const StyledTableCell = styled(TableCell)(({ theme }) => ({
    [`&.${tableCellClasses.head}`]: {
        backgroundColor: 'dodgerblue',
        color: '#000000',
        // color: theme.palette.common.white,
    },
    [`&.${tableCellClasses.body}`]: {
        fontSize: 16,
    },
    fontWeight:'bold',
    fontSize:18
}));

const StyledTableRow = styled(TableRow)(({ theme }) => ({
    '&:nth-of-type(odd)': {
        backgroundColor: theme.palette.action.hover,
    },
    // hide last border
    '&:last-child td, &:last-child th': {
        border: 0,
    },
}));


/**
 * Affiche le tableau des utilisateurs de l'application
 * Il permet de consulter les informations des utilisateurs, de lancer
 * une recherche et de demander la suppression d'un utilisateur après confirmation
 *
 * @param {Array} users
 * @param {Function} onDeleteUser
 * @param {Function} setRecherche
 * @param {Object|null} confirmerSuppression
 * @param {Function} setConfirmerSuppression
 * @param {Function} onConfirmDelete
 * @param {string} erreur Message d'erreur à afficher dans le tableau
 * @returns {JSX.Element} Le tableau des utilisateurs et la fenêtre de confirmation
 */
export default function UserTable({users, onDeleteUser, setRecherche, confirmerSuppression, setConfirmerSuppression, onConfirmDelete, erreur}) {

    return (
        <>
                        <div style={{marginBottom:30}}>
                            <SearchBar onRecherche={setRecherche}/>
                        </div>
                        {erreur && <Alert severity="error" sx={{fontSize:18, fontWeight:'bold'}}>{erreur}</Alert>}
                        <TableContainer component={Paper} elevation={6} sx={{maxHeight: 450,
                        overflowY: "auto"
                        }}>
                            <Table sx={{ minWidth: 700}} aria-label="customized table" stickyHeader>
                                <TableHead>
                                    <TableRow>
                                        <StyledTableCell align="center">Badge</StyledTableCell>
                                        <StyledTableCell align="left">Utilisateurs</StyledTableCell>
                                        <StyledTableCell align="left">Email</StyledTableCell>
                                        <StyledTableCell align="left">Role</StyledTableCell>
                                        <StyledTableCell align="right">Actions</StyledTableCell>
                                    </TableRow>
                                </TableHead>
                                <TableBody>
                                    {users?.map((user) => (
                                        <StyledTableRow key={user.uuid}>
                                            <StyledTableCell align="center">
                                                {user.role === 'admin' ?
                                                    <VerifiedIcon style={{ color: "blue" }}/>
                                                    :
                                                    <PersonIcon style={{ color: "black" }}/>}
                                            </StyledTableCell>
                                            <StyledTableCell component="th" scope="row" align='left'>
                                                {user.nom}, {user.prenom}
                                            </StyledTableCell>
                                            <StyledTableCell align="left">{user.email}</StyledTableCell>
                                            <StyledTableCell align="left">{user.role.toUpperCase()}</StyledTableCell>
                                            <StyledTableCell align="right" sx={{margin:14}}>
                                                <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 2 }}>
                                                    <IconButton size="small" color="error"
                                                                onClick={() => onDeleteUser(user.uuid)}>
                                                        <PersonRemoveIcon/>
                                                    </IconButton>
                                                </Box>
                                            </StyledTableCell>
                                        </StyledTableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </TableContainer>
            <Dialog open={confirmerSuppression !== null} onClose={() => setConfirmerSuppression(null)}>
                <DialogTitle>Confirmer la suppression</DialogTitle>
                <DialogContent>
                    Voulez-vous vraiment supprimer {confirmerSuppression?.prenom} {confirmerSuppression?.nom} ?
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setConfirmerSuppression(null)}>Non</Button>
                    <Button color="error" onClick={() => {
                        onConfirmDelete(confirmerSuppression.uuid)
                        setConfirmerSuppression(null)
                    }}>Oui</Button>
                </DialogActions>
            </Dialog>
        </>
    );
}
