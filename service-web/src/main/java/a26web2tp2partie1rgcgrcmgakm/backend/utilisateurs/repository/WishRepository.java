package a26web2tp2partie1rgcgrcmgakm.backend.utilisateurs.repository;

import a26web2tp2partie1rgcgrcmgakm.backend.utilisateurs.entity.Wish;
import org.springframework.data.repository.CrudRepository;

import java.util.List;

public interface WishRepository extends CrudRepository<Wish, Long> {

    //trouver wish avec son UUID
    Wish findWishByUuid(String uuid);

    //trouver tous les wishes des autres utilisateurs
    List<Wish> findByProprietaireNot(String proprietaire);

    // trouver tous les wishes de l'utilisateur connecté
    List<Wish> findByProprietaire(String proprietaire);

    // recherche dans les wishes de l'utilisateur
    List<Wish> findByTitreContainingIgnoreCaseAndProprietaireNot(
            String titre,
            String proprietaire
    );
}