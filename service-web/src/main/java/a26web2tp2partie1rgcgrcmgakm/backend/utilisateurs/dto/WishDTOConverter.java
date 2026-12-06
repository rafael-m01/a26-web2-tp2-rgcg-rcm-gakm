package a26web2tp2partie1rgcgrcmgakm.backend.utilisateurs.dto;

import a26web2tp2partie1rgcgrcmgakm.backend.utilisateurs.entity.Wish;

public class WishDTOConverter {

    public static WishDTO converterToDTO(Wish wish){
        return new WishDTO(
                wish.getUuid(),
                wish.getTitre(),
                wish.getSrc(),
                wish.getProprietaire()
        );
    }

    public static Wish convertToWish(WishDTO wishDTO){
        return new Wish(
                wishDTO.getUuid(),
                wishDTO.getTitre(),
                wishDTO.getSrc(),
                wishDTO.getProprietaire()
        );
    }
}
