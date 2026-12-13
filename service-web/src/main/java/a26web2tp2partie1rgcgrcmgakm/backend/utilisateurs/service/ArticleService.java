package a26web2tp2partie1rgcgrcmgakm.backend.utilisateurs.service;
import a26web2tp2partie1rgcgrcmgakm.backend.utilisateurs.dto.ArticleDTO;
import a26web2tp2partie1rgcgrcmgakm.backend.utilisateurs.dto.ArticleDTOConverter;
import a26web2tp2partie1rgcgrcmgakm.backend.utilisateurs.entity.Article;
import a26web2tp2partie1rgcgrcmgakm.backend.utilisateurs.repository.ArticleRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;
import java.util.Objects;

@Service
public class ArticleService {

    private final Logger logger = LoggerFactory.getLogger(ArticleService.class);
    private final ArticleRepository articleRepository;

    public ArticleService(ArticleRepository articleRepository){
        this.articleRepository = articleRepository;

    }

    @Transactional
    public String addArticleToUser(ArticleDTO dto){

        Article article = ArticleDTOConverter.convertToArticle(dto);
        articleRepository.save(article);
        return "article ajoute " +article.getId();
    }

    @Transactional
    public String modifyArticleFromUser(ArticleDTO dto) {

        Article article = articleRepository.findArticleByUuid(dto.getUuid());

        if (article == null) {
            return "Article introuvable";
        }

        if (!Objects.equals(article.getTitre(), dto.getTitre())) {
            article.setTitre(dto.getTitre());
        }

        if (!Objects.equals(article.getSrc(), dto.getSrc())) {
            article.setSrc(dto.getSrc());
        }

        if (!Objects.equals(article.getDescription(), dto.getDescription())) {
            article.setDescription(dto.getDescription());
        }

        if (!Objects.equals(article.getEtat(), dto.getEtat())) {
            article.setEtat(dto.getEtat());
        }

        if (article.getUnites() != dto.getUnites()) {
            article.setUnites(dto.getUnites());
        }


        articleRepository.save(article);

        return "Article modifié : " + article.getId();
    }

    @Transactional
    public String removeArticleFromUser(String uuid) {

        Article article = articleRepository.findArticleByUuid(uuid);

        if (article == null) {
            return "Article introuvable";
        }

        articleRepository.delete(article);

        return "Article effacé : " + article.getId();
    }

    @Transactional
    public String removeAllArticlesFromUser(String uuid){

        articleRepository.deleteArticlesByProprietaire(uuid);

        return "Articles effacés de L'utilisateur " + uuid;

    }

    @Transactional
    public List<ArticleDTO> getAllArticlesFromUser(String uuid) {

        List<Article> articles = articleRepository.findAllByProprietaire(uuid);

        List<ArticleDTO> articlesDTO = new ArrayList<>();

        for (Article article : articles){

            articlesDTO.add(ArticleDTOConverter.converterToDTO(article));

        }

        logger.info("tous les articles de "+ uuid + "envoyé au controller");

       return articlesDTO;


    }
}
