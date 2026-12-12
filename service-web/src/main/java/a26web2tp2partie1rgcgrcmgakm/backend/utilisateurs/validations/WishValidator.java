package a26web2tp2partie1rgcgrcmgakm.backend.utilisateurs.validations;

import a26web2tp2partie1rgcgrcmgakm.backend.utilisateurs.dto.WishDTO;
import org.springframework.stereotype.Component;

@Component
public class WishValidator {

    public String validateWish(WishDTO wishDTO) {

        if (wishDTO == null) {
            return "Les données de la wish sont obligatoires";
        }

        return validateTitre(wishDTO.getTitre()) +
                validateSrc(wishDTO.getSrc()) +
                validateProprietaire(wishDTO.getProprietaire());
    }

    public String validateTitre(String titre) {
        return titre != null && !titre.trim().isBlank()
                ? ""
                : "Le titre de la wish est obligatoire";
    }

    public String validateSrc(String src) {
        return src != null && !src.trim().isBlank()
                ? ""
                : "La source de la wish est obligatoire";
    }

    public String validateProprietaire(String proprietaire) {
        return proprietaire != null && !proprietaire.trim().isBlank()
                ? ""
                : "Le propriétaire de la wish est obligatoire";
    }
}