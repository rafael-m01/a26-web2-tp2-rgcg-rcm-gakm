package a26web2tp2partie1rgcgrcmgakm.backend.echanges.dto;

import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import lombok.ToString;

import java.util.List;

@Getter
@Setter
@ToString
@NoArgsConstructor
public class ModificationPropositionDTO {

    private String uuidUtilisateur;
    private List<String> uuidsOfferts;
    private List<String> uuidsDemandes;
}
