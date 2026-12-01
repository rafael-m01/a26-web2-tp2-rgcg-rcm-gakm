package a26web2tp2partie1rgcgrcmgakm.backend.admin.validations;

import a26web2tp2partie1rgcgrcmgakm.backend.admin.dto.UsersDTO;
import org.springframework.stereotype.Component;

@Component
public class UsersValidateur {

    public String validerUsers(UsersDTO usersDTO){
        return validateNom(usersDTO.getNom()) +
                validatePrenom(usersDTO.getPrenom()) +
                validateEmail(usersDTO.getEmail()) +
                validatePassword(usersDTO.getPassword()) +
                validateRole(usersDTO.getRole());
    }

    public String validateNom(String nom){
        return nom != null &&  !nom.trim().isBlank() ? "" : "Le nom est obligatoire !";
    }

    public String validatePrenom(String prenom){
        return prenom != null &&  !prenom.trim().isBlank() ? "" : "Le prenom est obligatoire !";
    }

    public String validateEmail(String email){

        if (email == null) return "Email invalid";

        String[] verifierEmail = email.trim().split("@");

        if (verifierEmail.length != 2) return "Email invalid";

        String avant = verifierEmail[0];
        String apres = verifierEmail[1];

        if (avant.isEmpty()) return "Email invalid";
        if (!apres.contains(".")) return "Email invalid";
        if (apres.startsWith(".") || apres.endsWith(".")) return "Email invalid";

        return "";
    }

    public String validatePassword(String password){
        return password != null && password.length() >= 4 ? "" : "Le mot de passe doit avoir minimum 4 caractere";
    }

    public String validateRole(String role){
        return "user".equals(role) || "admin".equals(role) ? "" : "Role invalid";
    }
}
