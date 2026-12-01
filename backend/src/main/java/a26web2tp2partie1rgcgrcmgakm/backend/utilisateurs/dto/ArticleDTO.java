package a26web2tp2partie1rgcgrcmgakm.backend.utilisateurs.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class ArticleDTO {
    private String uuid;
    private String titre;
    private String src;
    private String description;
    private String etat;
    private int unites;
    private String proprietaire;
}
