
package a26web2tp2partie1rgcgrcmgakm.backend.utilisateurs.service;

import a26web2tp2partie1rgcgrcmgakm.backend.utilisateurs.dto.WishDTO;
import a26web2tp2partie1rgcgrcmgakm.backend.utilisateurs.dto.WishDTOConverter;
import a26web2tp2partie1rgcgrcmgakm.backend.utilisateurs.entity.Wish;
import a26web2tp2partie1rgcgrcmgakm.backend.utilisateurs.repository.WishRepository;
import a26web2tp2partie1rgcgrcmgakm.backend.utilisateurs.exceptions.BadRequestException;
import a26web2tp2partie1rgcgrcmgakm.backend.utilisateurs.exceptions.ResourceNotFoundException;
import a26web2tp2partie1rgcgrcmgakm.backend.utilisateurs.validations.WishValidator;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;

@Service
public class WishService {

    private final Logger logger =
            LoggerFactory.getLogger(WishService.class);

    private final WishRepository wishRepository;
    private final WishValidator wishValidator;

    public WishService(
            WishRepository wishRepository,
            WishValidator wishValidator) {

        this.wishRepository = wishRepository;
        this.wishValidator = wishValidator;
    }

    @Transactional
    public String addWishToUser(WishDTO dto) {

        String errors = wishValidator.validateWish(dto);

        if (!errors.isEmpty()) {
            throw new BadRequestException(errors);
        }

        Wish wish = WishDTOConverter.convertToWish(dto);

        wishRepository.save(wish);

        logger.info("Wish ajouté : " + wish.getUuid());

        return "Wish ajouté : " + wish.getUuid();
    }

    @Transactional
    public String removeWishFromUser(String uuid) {

        if (uuid == null || uuid.isBlank()) {
            throw new BadRequestException(
                    "L'identifiant de la wish est obligatoire");
        }

        Wish wish = wishRepository.findWishByUuid(uuid);

        if (wish == null) {
            throw new ResourceNotFoundException(
                    "Wish introuvable : " + uuid);
        }

        wishRepository.delete(wish);

        logger.info("Wish supprimé : "+ uuid);

        return "Wish supprimé : " + uuid;
    }

    @Transactional(readOnly = true)
    public List<WishDTO> getAllWishes(String uuidUtilisateurConnecte) {

        if (uuidUtilisateurConnecte == null ||
                uuidUtilisateurConnecte.isBlank()) {
            throw new BadRequestException(
                    "L'identifiant de l'utilisateur est obligatoire");
        }

        List<Wish> allWishes =
                wishRepository.findByProprietaireNot(
                        uuidUtilisateurConnecte);

        List<WishDTO> allWishesDTO = new ArrayList<>();

        for (Wish wish : allWishes) {
            allWishesDTO.add(
                    WishDTOConverter.converterToDTO(wish));
        }

        logger.info("Wishes des autres utilisateurs récupérées");

        return allWishesDTO;
    }

    @Transactional(readOnly = true)
    public List<WishDTO> getAllWishesFromUser(
            String uuidUtilisateurConnecte) {

        if (uuidUtilisateurConnecte == null ||
                uuidUtilisateurConnecte.isBlank()) {
            throw new BadRequestException(
                    "L'identifiant de l'utilisateur est obligatoire");
        }

        List<Wish> allWishes =
                wishRepository.findByProprietaire(
                        uuidUtilisateurConnecte);

        List<WishDTO> allWishesDTO = new ArrayList<>();

        for (Wish wish : allWishes) {
            allWishesDTO.add(
                    WishDTOConverter.converterToDTO(wish));
        }

        logger.info("Wishes de "+uuidUtilisateurConnecte+" récupérées");

        return allWishesDTO;
    }

    @Transactional(readOnly = true)
    public List<WishDTO> getSearchedWishes(
            String uuidUtilisateurConnecte,
            String keyword) {

        if (uuidUtilisateurConnecte == null ||
                uuidUtilisateurConnecte.isBlank()) {
            throw new BadRequestException(
                    "L'identifiant de l'utilisateur est obligatoire");
        }

        if (keyword == null || keyword.isBlank()) {
            throw new BadRequestException(
                    "Le mot-clé de recherche est obligatoire");
        }

        List<Wish> allWishes =
                wishRepository.findByTitreContainingIgnoreCaseAndProprietaireNot(
                        keyword,
                        uuidUtilisateurConnecte
                );

        List<WishDTO> allWishesDTO = new ArrayList<>();

        for (Wish wish : allWishes) {
            allWishesDTO.add(
                    WishDTOConverter.converterToDTO(wish));
        }

        logger.info("Recherche de wishes effectuée : "+ keyword);

        return allWishesDTO;
    }
}
