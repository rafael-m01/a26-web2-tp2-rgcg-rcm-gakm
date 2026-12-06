package a26web2tp2partie1rgcgrcmgakm.backend.utilisateurs.repository;

import a26web2tp2partie1rgcgrcmgakm.backend.utilisateurs.entity.Wish;
import org.springframework.data.repository.CrudRepository;

import java.util.List;

public interface WishRepository extends CrudRepository<Wish, Long> {

    Wish findWishByUuid(String uuid);

    List<Wish> findByUuidNot(String uuid);

    List<Wish> findByUuid(String uuid);

    List<Wish> findByTitreContainingIgnoreCaseAndUuidNot(String titre, String uuid);

}
