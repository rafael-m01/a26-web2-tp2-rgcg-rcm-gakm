package a26web2tp2partie1rgcgrcmgakm.backend.echanges.dto;

import a26web2tp2partie1rgcgrcmgakm.backend.echanges.entity.StatutProposition;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import lombok.ToString;

@Getter
@Setter
@ToString
@NoArgsConstructor
public class ChangementStatutDTO {

    private StatutProposition statut;
    private String uuidUtilisateur;

}
