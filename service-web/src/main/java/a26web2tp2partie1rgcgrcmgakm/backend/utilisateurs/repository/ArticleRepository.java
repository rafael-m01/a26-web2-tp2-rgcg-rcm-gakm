package a26web2tp2partie1rgcgrcmgakm.backend.utilisateurs.repository;

import a26web2tp2partie1rgcgrcmgakm.backend.utilisateurs.entity.Article;
import org.springframework.data.repository.CrudRepository;

import java.util.List;

public interface ArticleRepository extends CrudRepository<Article, Long> {

    // trouver article par id
    Article findArticleByUuid(String uuid);

    // efface article de l'usager
    void deleteArticlesByProprietaire(String proprietaire);

    // trouver tous les articles de l'usager
    List<Article> findAllByProprietaire(String proprietaire);
}
