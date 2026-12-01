package a26web2tp2partie1rgcgrcmgakm.backend.echanges.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import lombok.ToString;

import java.util.ArrayList;
import java.util.List;
import java.util.Objects;
import java.util.UUID;

@Entity
@Setter
@Getter
@NoArgsConstructor
@ToString
public class Proposition {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(unique = true, nullable = false, updatable = false)
    private String uuid;

    @Enumerated(EnumType.STRING)
    private StatutProposition statut;

    private String proposeur;

    private String recepteur;

    @ElementCollection
    private List<String> offerts = new ArrayList<>();

    @ElementCollection
    private List<String> demandes = new ArrayList<>();

    private String description;

    private String uuidOrigine;

    public Proposition(StatutProposition statut, String proposeur, String recepteur, List<String> offerts, List<String> demandes, String description, String uuidOrigine) {
        this.statut = statut;
        this.proposeur = proposeur;
        this.recepteur = recepteur;
        this.offerts = offerts;
        this.demandes = demandes;
        this.description = description;
        this.uuidOrigine = uuidOrigine;
    }

    @PrePersist
    protected void onCreate(){
        if (this.uuid == null){
            this.uuid = UUID.randomUUID().toString();
        }
    }
}
