package a26web2tp2partie1rgcgrcmgakm.backend.utilisateurs.dto;

import a26web2tp2partie1rgcgrcmgakm.backend.utilisateurs.entity.Article;

public class ArticleDTOConverter {

    public static ArticleDTO converterToDTO(Article article){
        return new ArticleDTO(
                article.getUuid(),
                article.getTitre(),
                article.getSrc(),
                article.getDescription(),
                article.getEtat(),
                article.getUnites(),
                article.getProprietaire()
        );
    }

    public static Article convertToArticle(ArticleDTO articleDTO){
        return new Article(
                articleDTO.getUuid(),
                articleDTO.getTitre(),
                articleDTO.getSrc(),
                articleDTO.getUnites(),
                articleDTO.getDescription(),
                articleDTO.getEtat(),
                articleDTO.getProprietaire()
        );
    }
}
