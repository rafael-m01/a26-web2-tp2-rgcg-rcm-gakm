package a26web2tp2partie1rgcgrcmgakm.backend.utilisateurs.controller;

import a26web2tp2partie1rgcgrcmgakm.backend.admin.dto.UsersDTO;
import a26web2tp2partie1rgcgrcmgakm.backend.admin.service.UsersService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.web.bind.annotation.*;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/connexion")
public class ConnectionController {

    private final Logger logger = LoggerFactory.getLogger(ConnectionController.class);

    private final UsersService usersService;

    public ConnectionController(UsersService usersService){
        this.usersService = usersService;

    }

    @GetMapping("/{email}/{password}")
    public UsersDTO trouverUtilisateur(@PathVariable String email, @PathVariable String password){

        logger.info("chercher utilisateur connexion " +  email);
        return usersService.trouverUtilisateur(email,password);
    }
}
