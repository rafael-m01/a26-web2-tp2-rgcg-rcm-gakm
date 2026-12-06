package a26web2tp2partie1rgcgrcmgakm.backend.admin.dto;

import a26web2tp2partie1rgcgrcmgakm.backend.admin.model.Users;

public class UsersDTOConverter {


    public static UsersDTO convertToDTO(Users user){
        return new UsersDTO(
                user.getUuid(),
                user.getNom(),
                user.getPrenom(),
                user.getEmail(),
                user.getRole(),
                null,
                user.isProposer(),
                user.isContreProposer(),
                user.isAccepte()
        );
    }

    public static Users convertToUsers(UsersDTO usersDTO){
        return new Users(
                usersDTO.getUuid(),
                usersDTO.getNom(),
                usersDTO.getPrenom(),
                usersDTO.getEmail(),
                usersDTO.getPassword(),
                usersDTO.getRole(),
                usersDTO.isProposer(),
                usersDTO.isContreProposer(),
                usersDTO.isAccepte()
        );
    }
}
