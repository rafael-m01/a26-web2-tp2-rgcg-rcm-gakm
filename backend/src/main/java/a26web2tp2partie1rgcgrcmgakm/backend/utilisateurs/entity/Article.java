package a26web2tp2partie1rgcgrcmgakm.backend.utilisateurs.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.util.Objects;
import java.util.UUID;


@Entity
@Getter
@Setter
@NoArgsConstructor
public class  Article {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(unique = true, nullable = false, updatable = false)
    private String uuid;

    private String titre;

    private String src;

    private String description;

    private String etat;

    private int unites;

    /** uuid du propriétaire actuel (pas d'entité Utilisateur pour l'instant) */
    private String proprietaire;

    public Article(String uuid, String titre, String src, int unites, String description, String etat, String proprietaire) {
        this.uuid = uuid;
        this.titre = titre;
        this.src = src;
        this.description = description;
        this.etat = etat;
        this.unites = unites;
        this.proprietaire = proprietaire;
    }

    @PrePersist
    protected void onCreate(){
        if (this.uuid == null){
            this.uuid = UUID.randomUUID().toString();
        }
    }

    @Override
    public boolean equals(Object o) {
        if (o == this) return true;
        if (o == null || getClass() != o.getClass()) return false;
        Article that = (Article) o;
        return Objects.equals(uuid, that.uuid);
    }

    @Override
    public int hashCode() {
        return Objects.hash(id);
    }

    @Override
    public String toString() {
        return "Article{" +
                "uuid='" + uuid + '\'' +
                ", titre='" + titre + '\'' +
                ", src='" + src + '\'' +
                ", description='" + description + '\'' +
                ", etat='" + etat + '\'' +
                ", unites=" + unites +
                ", proprietaire='" + proprietaire + '\'' +
                '}';
    }
}