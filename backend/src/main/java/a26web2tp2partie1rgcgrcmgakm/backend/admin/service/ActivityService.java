package a26web2tp2partie1rgcgrcmgakm.backend.admin.service;

import a26web2tp2partie1rgcgrcmgakm.backend.admin.dto.ActivityDTO;
import a26web2tp2partie1rgcgrcmgakm.backend.admin.dto.ActivityDTOConverter;
import a26web2tp2partie1rgcgrcmgakm.backend.admin.model.Activity;
import a26web2tp2partie1rgcgrcmgakm.backend.admin.repository.ActivityRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.Collection;
import java.util.UUID;
import java.util.stream.Collectors;

@RequiredArgsConstructor
@Service
public class ActivityService {
    private final ActivityRepository  repo;

    public ActivityDTO enregistrer(String utilisateurUuid, String type, String details){
        Activity activite = Activity.builder()
                .uuid(UUID.randomUUID().toString())
                .utilisateurUuid(utilisateurUuid)
                .type(type)
                .horodate(LocalDateTime.now())
                .details(details).build();

        return ActivityDTOConverter.converterToDTO(repo.save(activite));
    }

    public Collection<ActivityDTO> rechercher(String type, String utilisateurUuid, LocalDate date){

        String typeFiltrer = (type == null || type.isBlank()) ? null : type;
        String utilisateurFiltrer = (utilisateurUuid == null || utilisateurUuid.isBlank()) ? null : utilisateurUuid;
        LocalDateTime debut = (date == null) ? null : date.atStartOfDay();
        LocalDateTime fin = (date == null) ? null : date.plusDays(1).atStartOfDay();

        return repo.recherche(typeFiltrer, utilisateurFiltrer, debut, fin).stream()
                .map(ActivityDTOConverter::converterToDTO)
                .collect(Collectors.toList());
    }
}
