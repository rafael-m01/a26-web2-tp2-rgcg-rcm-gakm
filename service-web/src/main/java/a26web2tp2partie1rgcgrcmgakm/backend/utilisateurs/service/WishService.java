package a26web2tp2partie1rgcgrcmgakm.backend.utilisateurs.service;

import a26web2tp2partie1rgcgrcmgakm.backend.utilisateurs.dto.WishDTO;
import a26web2tp2partie1rgcgrcmgakm.backend.utilisateurs.dto.WishDTOConverter;
import a26web2tp2partie1rgcgrcmgakm.backend.utilisateurs.entity.Wish;
import a26web2tp2partie1rgcgrcmgakm.backend.utilisateurs.exceptions.BadRequestException;
import a26web2tp2partie1rgcgrcmgakm.backend.utilisateurs.exceptions.ResourceNotFoundException;
import a26web2tp2partie1rgcgrcmgakm.backend.utilisateurs.repository.WishRepository;
import a26web2tp2partie1rgcgrcmgakm.backend.utilisateurs.validations.WishValidator;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;

@Service
public class WishService {

    private final Logger logger = LoggerFactory.getLogger(WishService.class);
    private final WishRepository wishRepository;
    private final WishValidator wishValidator;

    public WishService(WishRepository wishRepository, WishValidator wishValidator){
        this.wishRepository = wishRepository;
        this.wishValidator = wishValidator;
    }

    @Transactional
    public String removeWishFromUser(String uuid) {

        if (uuid == null || uuid.isBlank()) {
            throw new BadRequestException("L'UUID de la wish est obligatoire.");
        }

        Wish wish = wishRepository.findWishByUuid(uuid);

        if (wish == null) {
            throw new ResourceNotFoundException(
                    "Wish introuvable : " + uuid
            );
        }

        wishRepository.delete(wish);

        logger.info("Wish effacée : "+ wish.getUuid());

        return "Wish effacée : " + wish.getUuid();
    }

    @Transactional
    public String addWishToUser(WishDTO dto) {

        String erreurs = wishValidator.validateWish(dto);

        if (!erreurs.isEmpty()) {
            throw new BadRequestException(erreurs);
        }

        Wish wish = WishDTOConverter.convertToWish(dto);

        if (wish == null) {
            throw new BadRequestException("Impossible de convertir la wish en DTO.");
        }

        wishRepository.save(wish);

        logger.info("Wish ajoutée : "+ wish.getId());

        return "Wish ajoutée : " + wish.getId();
    }

    // returne tous les Wishes sauf de L'utilisateur
    @Transactional
    public List<WishDTO> getAllWishes(String uuidUtilisateurConnecte) {
        if (uuidUtilisateurConnecte == null || uuidUtilisateurConnecte.isBlank()) {
            throw new BadRequestException("L'UUID de l'utilisateur est obligatoire.");
        }

        List<Wish> allWishes = wishRepository.findByUuidNot(uuidUtilisateurConnecte);

        List<WishDTO> allWishesDTO = new ArrayList<>();

        for (Wish wish : allWishes) {
            allWishesDTO.add(WishDTOConverter.converterToDTO(wish));
        }

        return allWishesDTO;
    }

    @Transactional
    public List<WishDTO> getAllWishesFromUser(String uuidUtilisateurConnecte) {

        if (uuidUtilisateurConnecte == null || uuidUtilisateurConnecte.isBlank()) {
            throw new BadRequestException("L'UUID de l'utilisateur est obligatoire.");
        }

        List<Wish> allWishes = wishRepository.findByUuid(uuidUtilisateurConnecte);

        List<WishDTO> allWishesDTO = new ArrayList<>();

        for (Wish wish : allWishes) {
            allWishesDTO.add(WishDTOConverter.converterToDTO(wish));
        }

        return allWishesDTO;
    }

    @Transactional
    public List<WishDTO> getSearchedWishes(String uuidUtilisateurConnecte, String keyword) {

        if (uuidUtilisateurConnecte == null || uuidUtilisateurConnecte.isBlank()) {
            throw new BadRequestException("L'UUID de l'utilisateur est obligatoire.");
        }

        if (keyword == null || keyword.isBlank()) {
            throw new BadRequestException("Le mot-clé de recherche est obligatoire.");
        }

        List<Wish> allWishes =
                wishRepository.findByTitreContainingIgnoreCaseAndUuidNot(
                        keyword, uuidUtilisateurConnecte
                );

        List<WishDTO> allWishesDTO = new ArrayList<>();

        for (Wish wish : allWishes) {
            allWishesDTO.add(WishDTOConverter.converterToDTO(wish));
        }

        return allWishesDTO;
    }
}
