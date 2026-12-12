package a26web2tp2partie1rgcgrcmgakm.backend.utilisateurs.controller;

import a26web2tp2partie1rgcgrcmgakm.backend.utilisateurs.dto.WishDTO;
import a26web2tp2partie1rgcgrcmgakm.backend.utilisateurs.service.WishService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "http://localhost:5173",allowCredentials = "true")
@RestController
@RequestMapping("/utilisateurs")
public class WishController {

    private final Logger logger = LoggerFactory.getLogger(WishController.class);
    private final WishService wishService;

    public WishController(WishService wishService){

        this.wishService = wishService;
    }

    @PostMapping("/addWish")
    @ResponseStatus(HttpStatus.CREATED)
    public String addWishToUser(@RequestBody WishDTO dto){

        logger.info("ajouter wish  " + dto);
        return wishService.addWishToUser(dto);
    }



    @DeleteMapping("/deleteWish/{uuid}")
    public String removeWishFromUser(@PathVariable String uuid){

        logger.info("effacer wish " + uuid);
        return wishService.removeWishFromUser(uuid);
    }

    @GetMapping("/wishes/{uuidUtilisateurConnecte}")
    public List<WishDTO> getAllWishes(@PathVariable String uuidUtilisateurConnecte){

        logger.info("tous les wishes demandees sauf "+ uuidUtilisateurConnecte);
        return wishService.getAllWishes(uuidUtilisateurConnecte);
    }

    @GetMapping("/wishesUser/{uuidUtilisateurConnecte}")
    public List<WishDTO> getAllWishesFromUser(@PathVariable String uuidUtilisateurConnecte){

        logger.info("tous les wishes demandees de l`usager "+ uuidUtilisateurConnecte);
        return wishService.getAllWishesFromUser(uuidUtilisateurConnecte);
    }

    @GetMapping("/searchWish/{uuidUtilisateurConnecte}/{keyword}")
    public List<WishDTO> getSearchedWishes(
            @PathVariable String uuidUtilisateurConnecte,
            @PathVariable String keyword){

        logger.info("rercher  "+ keyword + "dans les wishes sauf de l`usager " + uuidUtilisateurConnecte);
        return wishService.getSearchedWishes(uuidUtilisateurConnecte, keyword);
    }


}
