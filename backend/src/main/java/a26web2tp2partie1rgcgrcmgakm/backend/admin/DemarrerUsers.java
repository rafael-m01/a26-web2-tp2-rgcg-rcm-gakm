package a26web2tp2partie1rgcgrcmgakm.backend.admin;
import a26web2tp2partie1rgcgrcmgakm.backend.admin.model.Users;
import a26web2tp2partie1rgcgrcmgakm.backend.admin.repository.UsersRepository;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.util.UUID;

@Slf4j
@Configuration
public class DemarrerUsers {

    @Bean
    CommandLineRunner initUsers(UsersRepository usersRepository){
        return args -> {
            ifNotExists(usersRepository,

                    "Dupont",
                    "Jean",
                    "jean.dupont@example.com",
                    "Password123!",
                    "user");

            ifNotExists(usersRepository,
                    "Martin",
                    "Sophie",
                    "sophie.martin@example.com",
                    "SecurePassword456!",
                    "user");

            ifNotExists(usersRepository,
                    "Lefebvre",
                    "Thomas",
                    "thomas.lefebvre@example.com",
                    "MySecretKey789*",
                    "admin");

            ifNotExists(usersRepository,
                    "Durand",
                    "Marie",
                    "marie.durand@example.com",
                    "MariePassword2024",
                    "user");

            ifNotExists(usersRepository,
                    "Moreau",
                    "Lucas",
                    "lucas.moreau@example.com",
                    "AdminPower2026!",
                    "admin");
        };
    }

    private void ifNotExists(UsersRepository repo, String nom, String prenom, String email, String password, String role){
        if (repo.existsByEmailIgnoreCase(email)) return;
        Users user = Users.builder()
                .uuid(UUID.randomUUID().toString())
                .nom(nom)
                .prenom(prenom)
                .email(email)
                .password(password)
                .role(role).build();
        log.info("preloading " + repo.save(user));
    }
}
