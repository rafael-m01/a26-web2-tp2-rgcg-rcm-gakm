package a26web2tp2partie1rgcgrcmgakm.backend.admin.repository;

import a26web2tp2partie1rgcgrcmgakm.backend.admin.model.Activity;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.CrudRepository;
import org.springframework.data.repository.query.Param;

import java.time.LocalDateTime;
import java.util.List;

public interface ActivityRepository extends CrudRepository<Activity, Long> {

    @Query("select a from Activity a where (:type is null or a.type = :type) " +
            "and (:utilisateurUuid is null or a.utilisateurUuid = :utilisateurUuid) " +
            "and (:debut is null or a.horodate >= :debut) and (:fin is null or a.horodate < :fin) " +
            "order by a.horodate desc")
    List<Activity> recherche(@Param("type") String type,
                             @Param("utilisateurUuid") String utilisateurUuid,
                             @Param("debut") LocalDateTime dateDebut, @Param("fin") LocalDateTime dateFin);
}
