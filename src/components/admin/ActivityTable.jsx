import {styled} from "@mui/material/styles";
import TableCell, {tableCellClasses} from "@mui/material/TableCell";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import Table from "@mui/material/Table";
import TableHead from "@mui/material/TableHead";
import TableBody from "@mui/material/TableBody";
import TableContainer from "@mui/material/TableContainer";

const StyledTableCell = styled(TableCell)(({ theme }) => ({
    [`&.${tableCellClasses.head}`]: {
        backgroundColor: 'dodgerblue',
        color: '#000000',
    },
    [`&.${tableCellClasses.body}`]: {
        fontSize: 16,
    },
    fontWeight:'bold',
    fontSize:18,
    padding: "16px 24px",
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
 * affiche la liste des activités dans un tableau
 * Il permet de consulter le type d'activité, l'utilisateur concerné,
 * la date et les détails de chaque activité.
 *
 * @param {Array} activites
 * @param {Object} getNom
 * @param {boolean} isFetching
 * @param {string} error
 */
export default function ActivityTable({activites, getNom, isFetching, error}){

    return(
        <>
            <TableContainer component={Paper} elevation={6} sx={{ width: '100%',
                overflowX: 'auto', maxHeight: 450, overflowY: "auto" }}>
                <Table sx={{ minWidth: 700,}} aria-label="customized table" stickyHeader>
                    <TableHead>
                        <TableRow>
                            <StyledTableCell align="center">Type</StyledTableCell>
                            <StyledTableCell align="center">Utilisateurs</StyledTableCell>
                            <StyledTableCell align="center">Date</StyledTableCell>
                            <StyledTableCell align="center">Details</StyledTableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {isFetching ? (
                            <StyledTableRow>
                                <StyledTableCell colSpan={4} align="center">
                                    Chargement...
                                </StyledTableCell>
                            </StyledTableRow>
                        ) : error ? (
                                <StyledTableRow>
                                    <StyledTableCell colSpan={4} align="center">
                                        {error}
                                    </StyledTableCell>
                                </StyledTableRow>
                            ) : activites.length > 0 ? (
                            activites.map((activity) => (
                                <StyledTableRow key={activity.uuid}>
                                    <StyledTableCell component="th" scope="row" align="left" sx={{ paddingLeft: "30px" }}>
                                        {activity.type || "Type inconnu"}
                                    </StyledTableCell>
                                    <StyledTableCell align="center">{getNom[activity.utilisateurUuid] || "Utilisateur inconnu"}</StyledTableCell>
                                    <StyledTableCell align="center">{activity.horodate ? new Date(activity.horodate).toLocaleString('fr-CA') : "Pas de date"}</StyledTableCell>
                                    <StyledTableCell align="center">{activity.details || "Aucun détail disponible"}
                                    </StyledTableCell>
                                </StyledTableRow>
                            ))
                        ) : (
                                <StyledTableRow>
                                    <StyledTableCell colSpan={4} align="center" style={{ color: 'blue', padding: '20px' }}>
                                        Aucune activité pour le moment.
                                    </StyledTableCell>
                                </StyledTableRow>
                            )}
                    </TableBody>
                </Table>
            </TableContainer>
        </>
    )
}