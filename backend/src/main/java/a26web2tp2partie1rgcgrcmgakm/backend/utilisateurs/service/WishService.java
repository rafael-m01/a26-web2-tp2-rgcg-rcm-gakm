package a26web2tp2partie1rgcgrcmgakm.backend.utilisateurs.service;

import a26web2tp2partie1rgcgrcmgakm.backend.utilisateurs.dto.WishDTO;
import a26web2tp2partie1rgcgrcmgakm.backend.utilisateurs.dto.WishDTOConverter;
import a26web2tp2partie1rgcgrcmgakm.backend.utilisateurs.entity.Wish;
import a26web2tp2partie1rgcgrcmgakm.backend.utilisateurs.repository.WishRepository;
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

    public WishService(WishRepository wishRepository){
        this.wishRepository = wishRepository;
    }

    @Transactional
    public String removeWishFromUser(String uuid) {

        Wish wish = wishRepository.findWishByUuid(uuid);

        if(wish == null){
            return "wish not found";
        }

        wishRepository.delete(wish);

        return "wish effacé: " + wish.getUuid();
    }

    @Transactional
    public String addWishToUser(WishDTO dto) {

        Wish wish = WishDTOConverter.convertToWish(dto);
        wishRepository.save(wish);

        return "Wish ajouté: " + wish.getId();
    }

    // returne tous les Wishes sauf de L'utilisateur
    @Transactional
    public List<WishDTO> getAllWishes(String uuidUtilisateurConnecte) {
        List<Wish> allWishes = wishRepository.findByUuidNot(uuidUtilisateurConnecte);
        List<WishDTO> allWishesDTO = new ArrayList<>();

        for (Wish wish : allWishes){
            allWishesDTO.add(WishDTOConverter.converterToDTO(wish));

        }

        return allWishesDTO;
    }

    @Transactional
    public List<WishDTO> getAllWishesFromUser(String uuidUtilisateurConnecte) {

        List<Wish> allWishes = wishRepository.findByUuid(uuidUtilisateurConnecte);
        List<WishDTO> allWishesDTO = new ArrayList<>();

        for (Wish wish : allWishes){
            allWishesDTO.add(WishDTOConverter.converterToDTO(wish));

        }

        return allWishesDTO;
    }

    @Transactional
    public List<WishDTO> getSearchedWishes(String uuidUtilisateurConnecte, String keyword) {

        List<Wish> allWishes = wishRepository.findByTitreContainingIgnoreCaseAndUuidNot(keyword,uuidUtilisateurConnecte);
        List<WishDTO> allWishesDTO = new ArrayList<>();

        for (Wish wish : allWishes){
            allWishesDTO.add(WishDTOConverter.converterToDTO(wish));

        }
        return allWishesDTO;
    }
}
