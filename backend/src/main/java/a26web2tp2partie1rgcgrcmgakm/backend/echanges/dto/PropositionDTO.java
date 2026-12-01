package a26web2tp2partie1rgcgrcmgakm.backend.echanges.dto;

import a26web2tp2partie1rgcgrcmgakm.backend.echanges.entity.StatutProposition;
import com.fasterxml.jackson.annotation.JsonCreator;
import lombok.Getter;
import lombok.Setter;
import lombok.ToString;

import java.util.ArrayList;
import java.util.List;
import java.util.Objects;

@Setter
@Getter
@ToString
public class PropositionDTO {

    private String uuid;
    private StatutProposition statut;
    private String uuidProposeur;
    private String uuidRecepteur;
    private List<String> uuidsOfferts = new ArrayList<>();
    private List<String> uuidsDemandes = new ArrayList<>();
    private int balance = 0;
    private String description;
    private String uuidOrigine;

    @JsonCreator
    public PropositionDTO() {
    }

    public PropositionDTO(String uuid, StatutProposition statut, String uuidProposeur, String uuidRecepteur, List<String> uuidsOfferts, List<String> uuidsDemandes, int balance, String description, String uuidOrigine) {
        this.uuid = uuid;
        this.statut = statut;
        this.uuidProposeur = uuidProposeur;
        this.uuidRecepteur = uuidRecepteur;
        this.uuidsOfferts = uuidsOfferts;
        this.uuidsDemandes = uuidsDemandes;
        this.balance = balance;
        this.description = description;
        this.uuidOrigine = uuidOrigine;
    }

    @Override
    public boolean equals(Object o) {
        if (o == null || getClass() != o.getClass()) return false;
        PropositionDTO that = (PropositionDTO) o;
        return balance == that.balance && Objects.equals(uuid, that.uuid) && statut == that.statut && Objects.equals(uuidProposeur, that.uuidProposeur) && Objects.equals(uuidRecepteur, that.uuidRecepteur) && Objects.equals(uuidsOfferts, that.uuidsOfferts) && Objects.equals(uuidsDemandes, that.uuidsDemandes);
    }

    @Override
    public int hashCode() {
        return Objects.hash(uuid, statut, uuidProposeur, uuidRecepteur, uuidsOfferts, uuidsDemandes, balance);
    }
}
