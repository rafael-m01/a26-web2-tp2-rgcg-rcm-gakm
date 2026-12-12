
package a26web2tp2partie1rgcgrcmgakm.backend.utilisateurs.controller;

import a26web2tp2partie1rgcgrcmgakm.backend.admin.dto.UsersDTO;
import a26web2tp2partie1rgcgrcmgakm.backend.admin.service.UsersService;
import jakarta.servlet.http.HttpSession;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.Map;

@CrossOrigin(
        origins = "http://localhost:5173",
        allowCredentials = "true"
)
@RestController
@RequestMapping("/connexion")
public class ConnectionController {

    private final Logger logger = LoggerFactory.getLogger(ConnectionController.class);

    private final UsersService usersService;

    public ConnectionController(UsersService usersService) {
        this.usersService = usersService;
    }

    // authentifier et créer une session
    @PostMapping
    public UsersDTO trouverUtilisateur(
            @RequestBody LoginRequest loginRequest,
            HttpSession session
    ) {

        logger.info("Chercher utilisateur connexion " + loginRequest.email());

        UsersDTO utilisateur = usersService.trouverUtilisateur(
                loginRequest.email(),
                loginRequest.password()
        );

        if (utilisateur == null) {
            throw new ResponseStatusException(
                    HttpStatus.UNAUTHORIZED,
                    "Identifiants invalides"
            );
        }

        // Stocke l'utilisateur dans la session HTTP côté serveur
        session.setAttribute("CONNECTED_USER", utilisateur);

        return utilisateur;
    }

    // récupérer l'utilisateur actuellement connecté
    @GetMapping("/me")
    public UsersDTO obtenirUtilisateurConnecte(HttpSession session) {

        logger.info("Récupération de l'utilisateur connecté");

        UsersDTO utilisateur = (UsersDTO) session.getAttribute("CONNECTED_USER");

        if (utilisateur == null) {
            throw new ResponseStatusException(
                    HttpStatus.UNAUTHORIZED,
                    "Aucun utilisateur connecté"
            );
        }

        return utilisateur;
    }

    // LOGOUT : détruire la session
    @PostMapping("/logout")
    public Map<String, String> deconnexion(HttpSession session) {

        logger.info("Déconnexion de l'utilisateur");

        session.invalidate();

        return Map.of(
                "message",
                "Déconnexion réussie"
        );
    }

    // DTO pour recevoir les informations de connexion
    public record LoginRequest(String email, String password) {
    }
}
