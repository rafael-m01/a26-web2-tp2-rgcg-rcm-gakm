package a26web2tp2partie1rgcgrcmgakm.backend.echanges.validation;

import a26web2tp2partie1rgcgrcmgakm.backend.echanges.dto.PropositionDTO;
import a26web2tp2partie1rgcgrcmgakm.backend.echanges.entity.Proposition;
import a26web2tp2partie1rgcgrcmgakm.backend.echanges.entity.StatutProposition;
import a26web2tp2partie1rgcgrcmgakm.backend.utilisateurs.entity.Article;
import a26web2tp2partie1rgcgrcmgakm.backend.utilisateurs.repository.ArticleRepository;
import org.springframework.stereotype.Component;

import java.util.List;
import java.util.Objects;

@Component
public class PropositionValidateur {

    private final ArticleRepository articleRepository;

    public PropositionValidateur(ArticleRepository articleRepository) {
        this.articleRepository = articleRepository;
    }

    public String validerCreation(PropositionDTO propositionDTO){
        if (propositionDTO.getUuidProposeur() == null) return "Le proposeur est obligatoire.";
        if (propositionDTO.getUuidRecepteur() == null) return "Le récepteur est obligatoire.";
        if (propositionDTO.getUuidRecepteur().equals(propositionDTO.getUuidProposeur())) return "Le récepteur de la proposition doit être différent du proposeur.";
        if (propositionDTO.getUuidsOfferts().isEmpty() && propositionDTO.getUuidsDemandes().isEmpty()) return "La proposition doit contenir au moins un article.";
        return "";
    }

    private String verifierProprietaire(List<String> ids, String proprietaireAttendu){
        for (String id: ids) {
            Article article = articleRepository.findArticleByUuid(id);
            // Un article supprimé n'a plus de titre : on ne peut donc pas le nommer
            if (article == null) return "Un des articles de cette proposition n'existe plus.";
            if (!Objects.equals(article.getProprietaire(), proprietaireAttendu))
                return "L'article « " + article.getTitre() + " » n'appartient plus à la bonne personne.";
        }
        return "";
    }

    public String validerArticles(Proposition proposition) {
        if (proposition.getOfferts().isEmpty() && proposition.getDemandes().isEmpty())
            return "Une proposition doit contenir au moins un article.";
        String message = verifierProprietaire(proposition.getOfferts(), proposition.getProposeur());
        if (!message.isEmpty()) return message;
        return verifierProprietaire(proposition.getDemandes(), proposition.getRecepteur());
    }

    public String validerChangement(Proposition proposition, String uuidUtilisateur, StatutProposition nouveauStatut){
        if (nouveauStatut == null || nouveauStatut == StatutProposition.EN_ATTENTE || nouveauStatut == StatutProposition.CONTRE_PROPOSEE)
            return "Statut demandé invalide.";
        if (proposition.getStatut() != StatutProposition.EN_ATTENTE)
            return "Cette proposition n'est plus en attente.";
        if ((nouveauStatut == StatutProposition.ACCEPTEE || nouveauStatut == StatutProposition.REFUSEE) && !Objects.equals(uuidUtilisateur, proposition.getRecepteur()))
            return "Seul le récepteur peut accepter ou refuser.";
        if (nouveauStatut == StatutProposition.ANNULEE && !Objects.equals(uuidUtilisateur, proposition.getProposeur()))
            return "Seul le proposeur peut annuler.";
        return "";
    }

    public String validerModification(Proposition proposition, String uuidUtilisateur){
        if (proposition.getStatut() != StatutProposition.EN_ATTENTE)
            return "Cette proposition n'est plus en attente.";
        if (!Objects.equals(proposition.getProposeur(), uuidUtilisateur))
            return "Seul le proposeur peut modifier sa proposition.";
        return "";
    }

    public String validerContreProposition(Proposition originale, String uuidUtilisateur){
        if (originale.getStatut() != StatutProposition.EN_ATTENTE)
            return "Cette proposition n'est plus en attente.";
        if (!Objects.equals(uuidUtilisateur, originale.getRecepteur()))
            return "Seul le récepteur peut faire une contre-proposition";
        return "";
    }
}
