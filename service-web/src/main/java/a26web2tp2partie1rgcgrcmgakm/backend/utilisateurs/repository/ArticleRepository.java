package a26web2tp2partie1rgcgrcmgakm.backend.utilisateurs.repository;

import a26web2tp2partie1rgcgrcmgakm.backend.utilisateurs.entity.Article;
import org.springframework.data.repository.CrudRepository;

import java.util.List;

public interface ArticleRepository extends CrudRepository<Article, Long> {

    // find article by article id
    Article findArticleByUuid(String uuid);

    // delete article from suer
    void deleteArticlesByProprietaire(String proprietaire);

    // find all articles from user
    List<Article> findAllByProprietaire(String proprietaire);
}
