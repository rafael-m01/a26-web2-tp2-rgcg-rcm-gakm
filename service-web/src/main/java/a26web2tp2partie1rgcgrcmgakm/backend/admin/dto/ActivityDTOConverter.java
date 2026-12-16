package a26web2tp2partie1rgcgrcmgakm.backend.admin.dto;

import a26web2tp2partie1rgcgrcmgakm.backend.admin.model.Activity;

public class ActivityDTOConverter {

    public static ActivityDTO converterToDTO(Activity activity){
        return new ActivityDTO(
                activity.getUuid(),
                activity.getUtilisateurUuid(),
                activity.getType(),
                activity.getHorodate(),
                activity.getDetails()
        );
    }
}
