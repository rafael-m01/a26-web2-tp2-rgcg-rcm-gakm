package a26web2tp2partie1rgcgrcmgakm.backend.admin.service;

import a26web2tp2partie1rgcgrcmgakm.backend.admin.dto.UsersDTOConverter;
import a26web2tp2partie1rgcgrcmgakm.backend.admin.exceptions.UsersConflictException;
import a26web2tp2partie1rgcgrcmgakm.backend.admin.exceptions.UsersInformationInvalidException;
import a26web2tp2partie1rgcgrcmgakm.backend.admin.exceptions.UsersNotFoundException;
import a26web2tp2partie1rgcgrcmgakm.backend.admin.exceptions.UsersUnauthorizedException;
import a26web2tp2partie1rgcgrcmgakm.backend.admin.model.Users;
import a26web2tp2partie1rgcgrcmgakm.backend.admin.dto.UsersDTO;
import a26web2tp2partie1rgcgrcmgakm.backend.admin.repository.UsersRepository;
import a26web2tp2partie1rgcgrcmgakm.backend.admin.validations.UsersValidateur;
import a26web2tp2partie1rgcgrcmgakm.backend.utilisateurs.entity.Article;
import a26web2tp2partie1rgcgrcmgakm.backend.utilisateurs.repository.ArticleRepository;
import a26web2tp2partie1rgcgrcmgakm.backend.utilisateurs.service.ArticleService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.Collection;
import java.util.List;
import java.util.Optional;
import java.util.UUID;
import java.util.stream.Collectors;


@Service
@RequiredArgsConstructor
public class UsersService {
    private final UsersRepository usersRepository;
    private final UsersValidateur usersValidateur;
    private final ActivityService activityService;
    private final ArticleService articleService;

    public Collection<UsersDTO> listerLesUtilisateurs(){
        return ((Collection<Users>) usersRepository.findAll())
                .stream().map(UsersDTOConverter::convertToDTO).collect(Collectors.toList());
    }

    public UsersDTO trouverUtilisateur(String email, String password){

        Users user = usersRepository.findByEmailAndPassword(email,password);

        if (user == null){

            throw new UsersNotFoundException("Utilisateur introuvable");
        }

        return UsersDTOConverter.convertToDTO(user);

    }

    public UsersDTO creerUtilisateur(UsersDTO userDTO, String uuidConnected){
        String aValide = usersValidateur.validerUsers(userDTO);

        if (!aValide.isEmpty()){
            throw new UsersInformationInvalidException(aValide);
        }

        if ( usersRepository.existsByEmailIgnoreCase(userDTO.getEmail())){
            throw new UsersConflictException("Cet email existe deja !");
        }

        Users user = Users.builder()
                .uuid(UUID.randomUUID().toString())
                .nom(userDTO.getNom())
                .prenom(userDTO.getPrenom())
                .email(userDTO.getEmail())
                .password(userDTO.getPassword())
                .role(userDTO.getRole())
                .build();

        Users sauvegarder = usersRepository.save(user);
        activityService.enregistrer(uuidConnected, "Creation d'un utilisateur",
                "Creation de l'utilisateur " + user.getNom() + " " + user.getPrenom());
        return UsersDTOConverter.convertToDTO(sauvegarder);

    }

    public void supprimerUser(String uuid, String uuidConnected){
        Users user = usersRepository.findByUuid(uuid)
                .orElseThrow(() -> new UsersNotFoundException("Utilisateur introuvable"));

        if (user.getUuid().equals(uuidConnected)){
            throw new UsersInformationInvalidException("Vous ne pouvez pas vous supprimer vous meme");
        }

        if ("admin".equals(user.getRole()) && usersRepository.countByRole("admin") == 1){
            throw new UsersInformationInvalidException("Il ne reste qu'un seul admin, celui-ci ne peut etre supprime");
        }
        articleService.removeAllArticlesFromUser(uuid);
        usersRepository.delete(user);

        activityService.enregistrer(uuidConnected, "Suppression d'utilisateur",
                "suppresion de l'utilisateur" + user.getNom() + " " +user.getPrenom());
    }

    public UsersDTO modifierDroits(String uuid, UsersDTO userDTO, String uuidConnected){
        Users user = usersRepository.findByUuid(uuid)
                .orElseThrow(() -> new UsersNotFoundException("Utilisateur introuvable"));

        if ("admin".equals(user.getRole())){
            throw  new UsersInformationInvalidException("Les admins n'ont pas de droits d'echange a modifier");
        }

        user.setProposer(userDTO.isProposer());
        user.setContreProposer(userDTO.isContreProposer());
        user.setAccepte(userDTO.isAccepte());

        Users sauvegarder = usersRepository.save(user);
        activityService.enregistrer(uuidConnected, "Modification d'un droit",
                "Droits de " + user.getNom() + " " + user.getPrenom() + " modifies");
        return UsersDTOConverter.convertToDTO(sauvegarder);
    }


    public boolean verifierDroit(String uuid, String droit) {

        Optional<Users> user = usersRepository.findByUuid(uuid);

        if (user.isEmpty()) return false;

        Users userRight = user.get();

        if ("admin".equals(userRight.getRole())) return false;

         switch (droit) {
             case "proposer": return userRight.isProposer();
             case "contreProposer": return userRight.isContreProposer();
             case "accepte": return userRight.isAccepte();
             default:
                 return false;
        }

    }
}
