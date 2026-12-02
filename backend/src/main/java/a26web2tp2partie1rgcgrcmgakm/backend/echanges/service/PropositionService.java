package a26web2tp2partie1rgcgrcmgakm.backend.echanges.service;

import a26web2tp2partie1rgcgrcmgakm.backend.admin.service.ActivityService;
import a26web2tp2partie1rgcgrcmgakm.backend.admin.service.UsersService;
import a26web2tp2partie1rgcgrcmgakm.backend.echanges.dto.ChangementStatutDTO;
import a26web2tp2partie1rgcgrcmgakm.backend.echanges.dto.CoteDTO;
import a26web2tp2partie1rgcgrcmgakm.backend.echanges.dto.ModificationPropositionDTO;
import a26web2tp2partie1rgcgrcmgakm.backend.echanges.dto.PropositionDTO;
import a26web2tp2partie1rgcgrcmgakm.backend.echanges.entity.Proposition;
import a26web2tp2partie1rgcgrcmgakm.backend.echanges.entity.StatutProposition;
import a26web2tp2partie1rgcgrcmgakm.backend.echanges.exception.DroitRefuseException;
import a26web2tp2partie1rgcgrcmgakm.backend.echanges.exception.PropositionInvalideException;
import a26web2tp2partie1rgcgrcmgakm.backend.echanges.exception.PropositionNotFoundException;
import a26web2tp2partie1rgcgrcmgakm.backend.echanges.repository.PropositionRepository;
import a26web2tp2partie1rgcgrcmgakm.backend.echanges.validation.PropositionValidateur;
import a26web2tp2partie1rgcgrcmgakm.backend.utilisateurs.entity.Article;
import a26web2tp2partie1rgcgrcmgakm.backend.utilisateurs.repository.ArticleRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;
import java.util.Objects;

@Service
public class PropositionService {

    private final Logger logger = LoggerFactory.getLogger(PropositionService.class);
    private final PropositionRepository propositionRepository;
    private final PropositionValidateur propositionValidateur;
    private final UsersService usersService;
    private final ActivityService activityService;
    private final ArticleRepository articleRepository;

    public PropositionService(PropositionRepository propositionRepository, PropositionValidateur propositionValidateur, UsersService usersService, ActivityService activityService, ArticleRepository articleRepository) {
        this.propositionRepository = propositionRepository;
        this.propositionValidateur = propositionValidateur;
        this.usersService = usersService;
        this.activityService = activityService;
        this.articleRepository = articleRepository;
    }

    private Proposition trouverProposition(String uuid){
        return propositionRepository.findByUuid(uuid).orElseThrow( () -> new PropositionNotFoundException("Proposition introuvable " + uuid));
    }

    private void exigerValide(String message){
        if (!message.isEmpty()){
            throw new PropositionInvalideException(message);
        }
    }

    private void transferer(List<String> uuids, String nouveauProprietaire) {
        for (String uuid : uuids) {
            Article article = articleRepository.findArticleByUuid(uuid);
            article.setProprietaire(nouveauProprietaire);
            articleRepository.save(article);
        }
    }

    private void accepter(Proposition proposition){
        exigerValide(propositionValidateur.validerArticles(proposition));
        transferer(proposition.getOfferts(), proposition.getRecepteur());
        transferer(proposition.getDemandes(), proposition.getProposeur());
    }

    private int sommePoints(List<String> uuids){
        int total = 0;
        for (String uuid: uuids){
            Article article = articleRepository.findArticleByUuid(uuid);
            if (article != null) total += article.getUnites();
        }
        return total;
    }

    private int calculerBalance(Proposition p){
        return sommePoints(p.getDemandes()) - sommePoints(p.getOfferts());
    }

    private PropositionDTO versDTOAvecBalance(Proposition p){
        PropositionDTO dto = ConverterProposition.versDTO(p);
        dto.setBalance(calculerBalance(p));
        return dto;
    }

    @Transactional(readOnly = true)
    public List<PropositionDTO> lister(String uuidUtilisateur){
        List<Proposition> propositions = propositionRepository.findAllByProposeurOrRecepteur(uuidUtilisateur, uuidUtilisateur);
        return propositions.stream().map(this::versDTOAvecBalance).toList();
    }

    @Transactional(readOnly = true)
    public PropositionDTO consulter(String uuid){
        return versDTOAvecBalance(trouverProposition(uuid));
    }

    /** Valide et enregistre une proposition, sans vérifier les droits (déjà faits par l'appelant). */
    private PropositionDTO enregistrerProposition(PropositionDTO dto){
        exigerValide(propositionValidateur.validerCreation(dto));
        Proposition proposition = ConverterProposition.aPartirDeDTO(dto);
        exigerValide(propositionValidateur.validerArticles(proposition));
        Proposition enregistree = propositionRepository.save(proposition);
        logger.info("Proposition créée : " + enregistree);
        return versDTOAvecBalance(enregistree);
    }

    @Transactional
    public PropositionDTO creer(PropositionDTO dto){
        exigerDroit(dto.getUuidProposeur(), "proposer", "Vous n'avez pas le droit de proposer.");
        PropositionDTO creee = enregistrerProposition(dto);
        journaliser(dto.getUuidProposeur(), "Proposition", "Proposition " + creee.getUuid());
        return creee;
    }

    @Transactional
    public PropositionDTO changerStatut(String uuid, ChangementStatutDTO changement) {
        Proposition proposition = trouverProposition(uuid);
        if (changement.getStatut() == StatutProposition.ACCEPTEE) {
            exigerDroit(changement.getUuidUtilisateur(), "accepte", "Vous n'avez pas le droit d'accepter.");
        }
        exigerValide(propositionValidateur.validerChangement(
                proposition, changement.getUuidUtilisateur(), changement.getStatut()));
        if (changement.getStatut() == StatutProposition.ACCEPTEE) {
            accepter(proposition);
        }
        proposition.setStatut(changement.getStatut());
        PropositionDTO resultat = versDTOAvecBalance(propositionRepository.save(proposition));
        journaliser(changement.getUuidUtilisateur(), "Changement de statut",
                "Statut " + changement.getStatut() + " pour la proposition " + uuid);
        return resultat;
    }

    @Transactional
    public PropositionDTO modifier(String uuid, ModificationPropositionDTO dto){
        Proposition proposition = trouverProposition(uuid);
        exigerValide(propositionValidateur.validerModification(proposition, dto.getUuidUtilisateur()));
        if (dto.getUuidsOfferts() != null) proposition.setOfferts(new ArrayList<>(dto.getUuidsOfferts()));
        if (dto.getUuidsDemandes() != null) proposition.setDemandes(new ArrayList<>(dto.getUuidsDemandes()));
        exigerValide(propositionValidateur.validerArticles(proposition));
        PropositionDTO resultat = versDTOAvecBalance(propositionRepository.save(proposition));
        journaliser(dto.getUuidUtilisateur(), "Modification", "Modification de la proposition " + uuid);
        return resultat;
    }

    @Transactional
    public PropositionDTO contreProposer(String uuidOriginale, PropositionDTO dto){
        Proposition originale = trouverProposition(uuidOriginale);
        exigerDroit(dto.getUuidProposeur(), "contreProposer", "Vous n'avez pas le droit de contre-proposer.");
        exigerValide(propositionValidateur.validerContreProposition(originale, dto.getUuidProposeur()));
        dto.setUuidRecepteur(originale.getProposeur());
        dto.setUuidOrigine(uuidOriginale);
        PropositionDTO nouvelle = enregistrerProposition(dto);
        originale.setStatut(StatutProposition.CONTRE_PROPOSEE);
        journaliser(dto.getUuidProposeur(), "Contre-proposition", "Contre-proposition de " + uuidOriginale);
        return nouvelle;
    }

    // TODO 404 quand l'entité Utilisateur existera
    @Transactional(readOnly = true)
    public CoteDTO calculerCote(String uuidUtilisateur){
        int cote = 0;
        for (Proposition p : propositionRepository.findAllByProposeurOrRecepteur(uuidUtilisateur, uuidUtilisateur)){
            if (p.getStatut() != StatutProposition.ACCEPTEE)
                continue;
            int balance = calculerBalance(p);
            if (Objects.equals(uuidUtilisateur, p.getProposeur()))
                cote += balance;
            else cote -= balance;
        }
        return new CoteDTO(uuidUtilisateur, cote);
    }

    private void exigerDroit(String uuidUtilisateur, String droit, String message) {
        if (!usersService.verifierDroit(uuidUtilisateur, droit)) {
            throw new DroitRefuseException(message);
        }
    }

    private void journaliser(String uuidUtilisateur, String type, String details) {
        activityService.enregistrer(uuidUtilisateur, type, details);
    }
}
