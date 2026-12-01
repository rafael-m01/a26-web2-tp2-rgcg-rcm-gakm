package a26web2tp2partie1rgcgrcmgakm.backend.echanges.dto;

import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
public class CoteDTO {

    private String uuidUtilisateur;
    private int cote;

    public CoteDTO(String uuidUtilisateur, int cote) {
        this.uuidUtilisateur = uuidUtilisateur;
        this.cote = cote;
    }
}
