package a26web2tp2partie1rgcgrcmgakm.backend.echanges.repository;

import a26web2tp2partie1rgcgrcmgakm.backend.echanges.entity.Proposition;
import org.springframework.data.repository.CrudRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface PropositionRepository extends CrudRepository<Proposition, String> {

    List<Proposition> findAllByProposeurOrRecepteur(String proposeur, String recepteur);

    Optional<Proposition> findFirstByUuid(String uuid);

    Optional<Proposition> findByUuid(String uuid);
    boolean existsByDescription(String description);
}
