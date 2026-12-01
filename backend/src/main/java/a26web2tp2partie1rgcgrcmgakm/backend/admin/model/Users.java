package a26web2tp2partie1rgcgrcmgakm.backend.admin.model;

import jakarta.persistence.*;
import lombok.*;

import java.util.ArrayList;
import java.util.List;

@Getter
@Setter
@Builder
@ToString
@AllArgsConstructor
@NoArgsConstructor
@Entity
@Table(name = "utilisateur")
@EqualsAndHashCode(onlyExplicitlyIncluded = true)
public class Users {
    @Id
    @EqualsAndHashCode.Include
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(unique = true, nullable = false)
    private String uuid;
    private String nom;
    private String prenom;

    @Column(unique = true)
    private String email;

    @ToString.Exclude
    private String password;
    private String role;

    @Builder.Default
    private boolean proposer = true;

    @Builder.Default
    private boolean contreProposer = true;

    @Builder.Default
    private boolean accepte = true;

    public Users(String uuid, String nom, String prenom, String email, String password, String role, boolean proposer, boolean contreProposer, boolean accepte) {
        this.uuid = uuid;
        this.nom = nom;
        this.prenom = prenom;
        this.email = email;
        this.password = password;
        this.role = role;
        this.proposer = proposer;
        this.contreProposer = contreProposer;
        this.accepte = accepte;
    }
}
