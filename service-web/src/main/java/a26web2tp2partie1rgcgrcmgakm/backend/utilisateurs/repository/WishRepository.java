package a26web2tp2partie1rgcgrcmgakm.backend.utilisateurs.repository;

import a26web2tp2partie1rgcgrcmgakm.backend.utilisateurs.entity.Wish;
import org.springframework.data.repository.CrudRepository;

import java.util.List;

public interface WishRepository extends CrudRepository<Wish, Long> {

    //find one wish using its unique UUID
    Wish findWishByUuid(String uuid);

    //find all wishes belonging to other users
    List<Wish> findByProprietaireNot(String proprietaire);

    // find all wishes belonging to the connected user
    List<Wish> findByProprietaire(String proprietaire);

    // search wishes belonging to other users
    List<Wish> findByTitreContainingIgnoreCaseAndProprietaireNot(
            String titre,
            String proprietaire
    );
}