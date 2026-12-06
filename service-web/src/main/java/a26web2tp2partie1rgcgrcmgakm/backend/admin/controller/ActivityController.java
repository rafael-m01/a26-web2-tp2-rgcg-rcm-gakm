package a26web2tp2partie1rgcgrcmgakm.backend.admin.controller;

import a26web2tp2partie1rgcgrcmgakm.backend.admin.dto.ActivityDTO;
import a26web2tp2partie1rgcgrcmgakm.backend.admin.service.ActivityService;
import lombok.RequiredArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.Collection;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/activites")
@CrossOrigin(origins = "http://localhost:5173")
public class ActivityController {

    private final ActivityService activityService;

    @GetMapping
    public Collection<ActivityDTO> getActivity(@RequestParam(required = false) String type,
                                          @RequestParam(required = false) String utilisateurUuid,
                                          @RequestParam(required = false)
                                          @DateTimeFormat(iso = DateTimeFormat.ISO.DATE)
                                              LocalDate date){
        return activityService.rechercher(type, utilisateurUuid, date);
    }

    @PostMapping("/post")
    public ActivityDTO saveActivity(@RequestParam String uuidUtilisateur,
                                    @RequestParam String type, @RequestParam String details){
            return activityService.enregistrer(uuidUtilisateur, type, details);
    }
}
