package a26web2tp2partie1rgcgrcmgakm.backend.utilisateurs.service;
import a26web2tp2partie1rgcgrcmgakm.backend.utilisateurs.dto.ArticleDTO;
import a26web2tp2partie1rgcgrcmgakm.backend.utilisateurs.dto.ArticleDTOConverter;
import a26web2tp2partie1rgcgrcmgakm.backend.utilisateurs.entity.Article;
import a26web2tp2partie1rgcgrcmgakm.backend.utilisateurs.exceptions.BadRequestException;
import a26web2tp2partie1rgcgrcmgakm.backend.utilisateurs.exceptions.ResourceNotFoundException;
import a26web2tp2partie1rgcgrcmgakm.backend.utilisateurs.repository.ArticleRepository;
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

    private final Logger logger = LoggerFactory.getLogger(ArticleService.class);
    private final ArticleRepository articleRepository;
    private final ArticleValidator articleValidator;

    public ArticleService(ArticleRepository articleRepository, ArticleValidator articleValidator){
        this.articleRepository = articleRepository;
        this.articleValidator = articleValidator;

    }

    @Transactional
    public String addArticleToUser(ArticleDTO dto){

        String erreurs = articleValidator.validateArticle(dto);
        if (!erreurs.isEmpty()) {
            throw new BadRequestException(erreurs);
        }

        Article article = ArticleDTOConverter.convertToArticle(dto);


        if (article == null) {
            throw new BadRequestException("Impossible de convertir l'article en DTO.");
        }

        articleRepository.save(article);

        logger.info("Article ajouté : "+ article.getId());
        return "article ajoute " +article.getId();
    }

    @Transactional
    public String modifyArticleFromUser(ArticleDTO dto) {

        if (dto == null) {
            throw new BadRequestException("Les données de l'article sont obligatoires.");
        }

        if (dto.getUuid() == null || dto.getUuid().isBlank()) {
            throw new BadRequestException("L'UUID de l'article est obligatoire.");
        }

        Article article = articleRepository.findArticleByUuid(dto.getUuid());

        if (article == null) {
            throw new ResourceNotFoundException(
                    "Article introuvable : " + dto.getUuid()
            );
        }


        // Validation et modification du titre
        if (!Objects.equals(article.getTitre(), dto.getTitre())) {

            String erreur = articleValidator.validateTitre(dto.getTitre());

            if (!erreur.isEmpty()) {
                throw new BadRequestException(erreur);
            }

            article.setTitre(dto.getTitre());
        }

        // Validation et modification de la source
        if (!Objects.equals(article.getSrc(), dto.getSrc())) {

            String erreur = articleValidator.validateSrc(dto.getSrc());

            if (!erreur.isEmpty()) {
                throw new BadRequestException(erreur);
            }

            article.setSrc(dto.getSrc());
        }

        // Validation et modification de la description
        if (!Objects.equals(article.getDescription(), dto.getDescription())) {

            String erreur = articleValidator.validateDescription(
                    dto.getDescription()
            );

            if (!erreur.isEmpty()) {
                throw new BadRequestException(erreur);
            }

            article.setDescription(dto.getDescription());
        }

        // Validation et modification de l'état
        if (!Objects.equals(article.getEtat(), dto.getEtat())) {

            String erreur = articleValidator.validateEtat(dto.getEtat());

            if (!erreur.isEmpty()) {
                throw new BadRequestException(erreur);
            }

            article.setEtat(dto.getEtat());
        }

        // Validation et modification des unités
        if (article.getUnites() != dto.getUnites()) {

            String erreur = articleValidator.validateUnites(dto.getUnites());

            if (!erreur.isEmpty()) {
                throw new BadRequestException(erreur);
            }

            article.setUnites(dto.getUnites());
        }

        // Validation et modification du propriétaire
        if (!Objects.equals(article.getProprietaire(), dto.getProprietaire())) {

            String erreur = articleValidator.validateProprietaire(
                    dto.getProprietaire()
            );

            if (!erreur.isEmpty()) {
                throw new BadRequestException(erreur);
            }

            article.setProprietaire(dto.getProprietaire());
        }

        articleRepository.save(article);

        return "Article modifié : " + article.getId();
    }

    @Transactional
    public String removeArticleFromUser(String uuid) {

        if (uuid == null || uuid.isBlank()) {
            throw new BadRequestException("L'UUID de l'article est obligatoire.");
        }

        Article article = articleRepository.findArticleByUuid(uuid);

        if (article == null) {
            throw new ResourceNotFoundException(
                    "Article introuvable : " + uuid
            );
        }


        articleRepository.delete(article);

        logger.info("Article effacé : "+ article.getId());


        return "Article effacé : " + article.getId();
    }

    @Transactional
    public String removeAllArticlesFromUser(String uuid){

        if (uuid == null || uuid.isBlank()) {
            throw new BadRequestException("L'UUID de l'utilisateur est obligatoire.");
        }

        articleRepository.deleteArticlesByProprietaire(uuid);


        logger.info("Articles effacés de l'utilisateur : "+ uuid);
        return "Articles effacés de L'utilisateur " + uuid;

    }

    @Transactional
    public List<ArticleDTO> getAllArticlesFromUser(String uuid) {

        if (uuid == null || uuid.isBlank()) {
            throw new BadRequestException("L'UUID de l'utilisateur est obligatoire.");
        }

        List<Article> articles = articleRepository.findAllByProprietaire(uuid);

        List<ArticleDTO> articlesDTO = new ArrayList<>();

        for (Article article : articles){

            articlesDTO.add(ArticleDTOConverter.converterToDTO(article));

        }

        logger.info("tous les articles de "+ uuid + "envoyé au controller");

       return articlesDTO;


    }
}
