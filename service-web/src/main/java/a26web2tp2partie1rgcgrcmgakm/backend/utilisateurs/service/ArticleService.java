
package a26web2tp2partie1rgcgrcmgakm.backend.utilisateurs.service;

import a26web2tp2partie1rgcgrcmgakm.backend.utilisateurs.dto.ArticleDTO;
import a26web2tp2partie1rgcgrcmgakm.backend.utilisateurs.dto.ArticleDTOConverter;
import a26web2tp2partie1rgcgrcmgakm.backend.utilisateurs.entity.Article;
import a26web2tp2partie1rgcgrcmgakm.backend.utilisateurs.repository.ArticleRepository;
import a26web2tp2partie1rgcgrcmgakm.backend.utilisateurs.exceptions.BadRequestException;
import a26web2tp2partie1rgcgrcmgakm.backend.utilisateurs.exceptions.ResourceNotFoundException;
import a26web2tp2partie1rgcgrcmgakm.backend.utilisateurs.validations.ArticleValidator;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;
import java.util.Objects;

@Service
public class ArticleService {

    private final Logger logger =
            LoggerFactory.getLogger(ArticleService.class);

    private final ArticleRepository articleRepository;
    private final ArticleValidator articleValidator;

    public ArticleService(
            ArticleRepository articleRepository,
            ArticleValidator articleValidator) {

        this.articleRepository = articleRepository;
        this.articleValidator = articleValidator;
    }

    @Transactional
    public String addArticleToUser(ArticleDTO dto) {

        String errors = articleValidator.validateArticle(dto);

        if (!errors.isEmpty()) {
            throw new BadRequestException(errors);
        }

        Article article = ArticleDTOConverter.convertToArticle(dto);

        articleRepository.save(article);

        logger.info("Article ajouté : "+ article.getUuid());

        return "Article ajouté : " + article.getUuid();
    }

    @Transactional
    public String modifyArticleFromUser(ArticleDTO dto) {

        if (dto == null) {
            throw new BadRequestException(
                    "Les données de l'article sont obligatoires");
        }

        if (dto.getUuid() == null || dto.getUuid().isBlank()) {
            throw new BadRequestException(
                    "L'identifiant de l'article est obligatoire");
        }

        String errors = articleValidator.validateArticle(dto);

        if (!errors.isEmpty()) {
            throw new BadRequestException(errors);
        }

        Article article =
                articleRepository.findArticleByUuid(dto.getUuid());

        if (article == null) {
            throw new ResourceNotFoundException(
                    "Article introuvable : " + dto.getUuid());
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

        logger.info("Article modifié : "+ article.getUuid());

        return "Article modifié : " + article.getUuid();
    }

    @Transactional
    public String removeArticleFromUser(String uuid) {

        if (uuid == null || uuid.isBlank()) {
            throw new BadRequestException(
                    "L'identifiant de l'article est obligatoire");
        }

        Article article = articleRepository.findArticleByUuid(uuid);

        if (article == null) {
            throw new ResourceNotFoundException(
                    "Article introuvable : " + uuid);
        }

        articleRepository.delete(article);

        logger.info("Article supprimé : "+ uuid);

        return "Article supprimé : " + uuid;
    }

    @Transactional
    public String removeAllArticlesFromUser(String uuid) {

        if (uuid == null || uuid.isBlank()) {
            throw new BadRequestException(
                    "L'identifiant du propriétaire est obligatoire");
        }

        articleRepository.deleteArticlesByProprietaire(uuid);

        logger.info("Tous les articles supprimés pour : "+ uuid);

        return "Articles supprimés de l'utilisateur : " + uuid;
    }

    @Transactional(readOnly = true)
    public List<ArticleDTO> getAllArticlesFromUser(String uuid) {

        if (uuid == null || uuid.isBlank()) {
            throw new BadRequestException(
                    "L'identifiant du propriétaire est obligatoire");
        }

        List<Article> articles =
                articleRepository.findAllByProprietaire(uuid);

        List<ArticleDTO> articlesDTO = new ArrayList<>();

        for (Article article : articles) {
            articlesDTO.add(
                    ArticleDTOConverter.converterToDTO(article));
        }

        logger.info("Tous les articles de "+uuid+" envoyés au controller");

        return articlesDTO;
    }
}
