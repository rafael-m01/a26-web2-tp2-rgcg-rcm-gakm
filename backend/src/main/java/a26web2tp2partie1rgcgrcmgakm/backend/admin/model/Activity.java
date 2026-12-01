package a26web2tp2partie1rgcgrcmgakm.backend.admin.model;

import com.fasterxml.jackson.annotation.JsonFormat;
import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;

@Entity
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Getter
@Setter
@EqualsAndHashCode(onlyExplicitlyIncluded = true)
@Table(name = "activite")
public class Activity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @EqualsAndHashCode.Include
    private Long id;

    @Column(unique = true, nullable = false)
    private String uuid;
    private String utilisateurUuid;
    private String type;

    @JsonFormat(pattern = "yyyy-MM-dd HH:mm:ss")
    private LocalDateTime horodate;
    private String details;

    public Activity(String uuid, String utilisateurUuid, String type, LocalDateTime horodate, String details) {
        this.uuid = uuid;
        this.utilisateurUuid = utilisateurUuid;
        this.type = type;
        this.horodate = horodate;
        this.details = details;
    }
}
