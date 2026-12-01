package a26web2tp2partie1rgcgrcmgakm.backend.admin.controller;

import a26web2tp2partie1rgcgrcmgakm.backend.admin.dto.UsersDTO;
import a26web2tp2partie1rgcgrcmgakm.backend.admin.exceptions.*;
import a26web2tp2partie1rgcgrcmgakm.backend.admin.service.UsersService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.Collection;

@RestController
@RequestMapping("/api/utilisateurs")
@CrossOrigin(origins = "http://localhost:5173")
@RequiredArgsConstructor
public class UsersController {

    private final UsersService usersService;

    @GetMapping
    public Collection<UsersDTO> getAllUsers(){
        return usersService.listerLesUtilisateurs();
    }

    @PostMapping("/post")
    public UsersDTO addUser(@RequestBody UsersDTO usersDTO, @RequestParam String uuidUserConnected){
        return usersService.creerUtilisateur(usersDTO, uuidUserConnected);
    }

    @PutMapping("/droits/{uuid}")
    public UsersDTO modifyRight(@PathVariable String uuid, @RequestBody UsersDTO usersDTO, @RequestParam String uuidUserConnected){
       return usersService.modifierDroits(uuid, usersDTO, uuidUserConnected);
    }

    @DeleteMapping("/delete/{uuid}")
    public void deleteUser(@PathVariable String uuid, @RequestParam String uuidUserConnected){
        usersService.supprimerUser(uuid, uuidUserConnected);
    }

    @ExceptionHandler(UsersNotFoundException.class)
    @ResponseStatus(HttpStatus.NOT_FOUND)
    UsersError handleNotFound(UsersNotFoundException ex){
        return  new UsersError(ex.getMessage());
    }


    @ExceptionHandler(UsersInformationInvalidException.class)
    @ResponseStatus(HttpStatus.BAD_REQUEST)
    UsersError handleInformationInvalid(UsersInformationInvalidException ex){
        return  new UsersError(ex.getMessage());
    }


    @ExceptionHandler(UsersConflictException.class)
    @ResponseStatus(HttpStatus.CONFLICT)
    UsersError handleConflict(UsersConflictException ex){
        return  new UsersError(ex.getMessage());
    }

    @ExceptionHandler(UsersUnauthorizedException.class)
    @ResponseStatus(HttpStatus.UNAUTHORIZED)
    UsersError handleUnauthorized(UsersUnauthorizedException ex){
        return  new UsersError(ex.getMessage());
    }

}
