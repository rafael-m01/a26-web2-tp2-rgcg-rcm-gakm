package a26web2tp2partie1rgcgrcmgakm.backend.echanges.controller;

import a26web2tp2partie1rgcgrcmgakm.backend.echanges.dto.ChangementStatutDTO;
import a26web2tp2partie1rgcgrcmgakm.backend.echanges.dto.CoteDTO;
import a26web2tp2partie1rgcgrcmgakm.backend.echanges.dto.ModificationPropositionDTO;
import a26web2tp2partie1rgcgrcmgakm.backend.echanges.dto.PropositionDTO;
import a26web2tp2partie1rgcgrcmgakm.backend.echanges.service.PropositionService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/echanges")
public class PropositionController {

    private final Logger logger = LoggerFactory.getLogger(PropositionController.class);
    private final PropositionService propositionService;


    public PropositionController(PropositionService propositionService) {
        this.propositionService = propositionService;
    }

    @GetMapping("/propositions")
    public List<PropositionDTO> lister(@RequestParam String utilisateur){
        logger.info("lister " + utilisateur);
        return propositionService.lister(utilisateur);
    }

    @GetMapping("/propositions/{uuid}")
    public PropositionDTO consulter(@PathVariable String uuid){
        logger.info("consulter " + uuid);
        return propositionService.consulter(uuid);
    }

    @PostMapping("/propositions")
    @ResponseStatus(HttpStatus.CREATED)
    public PropositionDTO creer(@RequestBody PropositionDTO dto){
        logger.info("creer " + dto);
        dto.setUuidOrigine(null);
        return propositionService.creer(dto);
    }

    @PatchMapping("/propositions/{uuid}/statut")
    public PropositionDTO changerStatut(@PathVariable String uuid, @RequestBody ChangementStatutDTO changement) {
        logger.info("changerStatut " + uuid + " → " + changement.getStatut() + " par " + changement.getUuidUtilisateur());
        return propositionService.changerStatut(uuid, changement);
    }

    @PatchMapping("/propositions/{uuid}")
    public PropositionDTO modifier(@PathVariable String uuid, @RequestBody ModificationPropositionDTO dto){
        logger.info("modifier " + dto);
        return propositionService.modifier(uuid, dto);
    }

    @PostMapping("/propositions/{uuid}/contre")
    @ResponseStatus(HttpStatus.CREATED)
    public PropositionDTO contreProposer(@PathVariable String uuid, @RequestBody PropositionDTO dto){
        logger.info("contre_proposer " + dto);
        return propositionService.contreProposer(uuid, dto);
    }

    @GetMapping("/utilisateurs/{uuid}/cote")
    public CoteDTO calculerCote(@PathVariable String uuid){
        logger.info("cote de " + uuid);
        return propositionService.calculerCote(uuid);
    }
}
