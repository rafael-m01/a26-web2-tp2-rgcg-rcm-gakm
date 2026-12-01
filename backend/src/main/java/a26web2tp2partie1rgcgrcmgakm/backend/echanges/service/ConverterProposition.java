package a26web2tp2partie1rgcgrcmgakm.backend.echanges.service;

import a26web2tp2partie1rgcgrcmgakm.backend.echanges.dto.PropositionDTO;
import a26web2tp2partie1rgcgrcmgakm.backend.echanges.entity.Proposition;
import a26web2tp2partie1rgcgrcmgakm.backend.echanges.entity.StatutProposition;

import java.util.ArrayList;

public class ConverterProposition {

    public static PropositionDTO versDTO(Proposition proposition){
        return new PropositionDTO(
                proposition.getUuid(),
                proposition.getStatut(),
                proposition.getProposeur(),
                proposition.getRecepteur(),
                new ArrayList<>(proposition.getOfferts()),
                new ArrayList<>(proposition.getDemandes()),
                0,
                proposition.getDescription(),
                proposition.getUuidOrigine());
    }

    public static Proposition aPartirDeDTO(PropositionDTO propositionDTO){
        return new Proposition(
                StatutProposition.EN_ATTENTE,
                propositionDTO.getUuidProposeur(),
                propositionDTO.getUuidRecepteur(),
                new ArrayList<>(propositionDTO.getUuidsOfferts()),
                new ArrayList<>(propositionDTO.getUuidsDemandes()),
                propositionDTO.getDescription(),
                propositionDTO.getUuidOrigine()
        );
    }
}
