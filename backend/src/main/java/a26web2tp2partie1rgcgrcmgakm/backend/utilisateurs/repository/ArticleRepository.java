package a26web2tp2partie1rgcgrcmgakm.backend.utilisateurs.repository;

import a26web2tp2partie1rgcgrcmgakm.backend.utilisateurs.entity.Article;
import org.springframework.data.repository.CrudRepository;

import java.util.List;

public interface ArticleRepository extends CrudRepository<Article, Long> {

    Article findArticleByUuid(String uuid);

    void deleteArticlesByProprietaire(String proprietaire);

    List<Article> findAllByProprietaire(String proprietaire);
}
