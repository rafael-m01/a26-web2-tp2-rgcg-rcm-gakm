package a26web2tp2partie1rgcgrcmgakm.backend.utilisateurs.validations;

import a26web2tp2partie1rgcgrcmgakm.backend.utilisateurs.dto.ArticleDTO;
import org.springframework.stereotype.Component;

@Component
public class ArticleValidator {

    public String validateArticle(ArticleDTO articleDTO) {

        if (articleDTO == null) {
            return "Les données de l'article sont obligatoires";
        }

        return validateTitre(articleDTO.getTitre()) +
                validateSrc(articleDTO.getSrc()) +
                validateDescription(articleDTO.getDescription()) +
                validateEtat(articleDTO.getEtat()) +
                validateUnites(articleDTO.getUnites()) +
                validateProprietaire(articleDTO.getProprietaire());
    }

    public String validateTitre(String titre) {
        return titre != null && !titre.trim().isBlank()
                ? ""
                : "Le titre de l'article est obligatoire";
    }

    public String validateSrc(String src) {
        return src != null && !src.trim().isBlank()
                ? ""
                : "La source de l'article est obligatoire";
    }

    public String validateDescription(String description) {
        return description != null && !description.trim().isBlank()
                ? ""
                : "La description de l'article est obligatoire";
    }

    public String validateEtat(String etat) {
        return etat != null && !etat.trim().isBlank()
                ? ""
                : "L'état de l'article est obligatoire";
    }

    public String validateUnites(int unites) {
        return unites > 0
                ? ""
                : "Le nombre d'unités doit être supérieur à 0";
    }

    public String validateProprietaire(String proprietaire) {
        return proprietaire != null && !proprietaire.trim().isBlank()
                ? ""
                : "Le propriétaire de l'article est obligatoire";
    }
}