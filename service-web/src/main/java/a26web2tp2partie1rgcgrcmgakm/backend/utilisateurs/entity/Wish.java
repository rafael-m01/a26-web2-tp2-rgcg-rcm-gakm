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
public class Wish {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(unique = true, nullable = false, updatable = false)
    private String uuid;

    private String titre;

    private String src;


    /** uuid du propriétaire actuel (pas d'entité Utilisateur pour l'instant) */
    private String proprietaire;

    public Wish(String uuid, String titre, String src, String proprietaire) {
        this.uuid = uuid;
        this.titre = titre;
        this.src = src;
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
        Wish that = (Wish) o;
        return Objects.equals(uuid, that.uuid);
    }

    @Override
    public int hashCode() {
        return Objects.hash(id);
    }

    @Override
    public String toString() {
        return "Wish{" +
                "uuid='" + uuid + '\'' +
                ", titre='" + titre + '\'' +
                ", src='" + src + '\'' +
                ", proprietaire='" + proprietaire + '\'' +
                '}';
    }
}