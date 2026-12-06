package a26web2tp2partie1rgcgrcmgakm.backend.echanges.controller;

import a26web2tp2partie1rgcgrcmgakm.backend.utilisateurs.dto.ArticleDTO;
import a26web2tp2partie1rgcgrcmgakm.backend.utilisateurs.dto.ArticleDTOConverter;
import a26web2tp2partie1rgcgrcmgakm.backend.utilisateurs.entity.Article;
import a26web2tp2partie1rgcgrcmgakm.backend.utilisateurs.repository.ArticleRepository;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;

import java.util.ArrayList;
import java.util.List;

/**
 * Articles vus par le module d'échanges : tous les articles (de tous les propriétaires),
 * pour afficher ceux d'une proposition et ceux du destinataire.
 */
@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/echanges")
public class ArticleEchangeController {
    private final ArticleRepository articleRepository;

    public ArticleEchangeController(ArticleRepository articleRepository) {
        this.articleRepository = articleRepository;
    }

    @GetMapping("/articles")
    @Transactional(readOnly = true)
    public List<ArticleDTO> lister() {
        List<ArticleDTO> resultat = new ArrayList<>();
        for (Article article : articleRepository.findAll()) {
            resultat.add(ArticleDTOConverter.converterToDTO(article));
        }
        return resultat;
    }
}
