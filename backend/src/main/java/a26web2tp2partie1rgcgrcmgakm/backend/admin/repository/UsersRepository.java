package a26web2tp2partie1rgcgrcmgakm.backend.admin.repository;

import a26web2tp2partie1rgcgrcmgakm.backend.admin.model.Users;
import org.springframework.data.repository.CrudRepository;

import java.util.List;
import java.util.Optional;

public interface UsersRepository extends CrudRepository<Users, Long> {
    boolean existsByEmailIgnoreCase(String email);
    Optional<Users> findByUuid(String uuid);
    Optional<Users> findByEmailIgnoreCase(String email);
    Long countByRole(String role);
    List<Users> findByRole(String role);

    Users findByEmailAndPassword(String email, String password);
}
