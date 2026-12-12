package a26web2tp2partie1rgcgrcmgakm.backend.utilisateurs.controller;

import a26web2tp2partie1rgcgrcmgakm.backend.utilisateurs.dto.ArticleDTO;
import a26web2tp2partie1rgcgrcmgakm.backend.utilisateurs.service.ArticleService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "http://localhost:5173",allowCredentials = "true")
@RestController
@RequestMapping("/utilisateurs")
public class ArticleController {

    private final Logger logger = LoggerFactory.getLogger(ArticleController.class);
    private final ArticleService articleService;

    public ArticleController(ArticleService articleService){
        this.articleService = articleService;
    }

    @PostMapping("/addArticle")
    @ResponseStatus(HttpStatus.CREATED)
    public String addArticleToUser(@RequestBody ArticleDTO dto){

        logger.info("ajouter article " + dto);
        return articleService.addArticleToUser(dto);
    }

    @PatchMapping("/modifyArticle")
    public String modifyArticleFromUser(@RequestBody ArticleDTO dto){

        logger.info("modifier article " + dto);
        return articleService.modifyArticleFromUser(dto);

    }

    @DeleteMapping("/deleteArticle/{uuid}")
    public String removeArticleFromUser(@PathVariable String uuid){

        logger.info("effacer article " + uuid);
        return articleService.removeArticleFromUser(uuid);
    }

    @DeleteMapping("/deleteAllArticles/{uuid}")
    public String removeAllArticlesFromUser(@PathVariable String uuid){

        logger.info("effacer tous les articles de " + uuid);
        return articleService.removeAllArticlesFromUser(uuid);
    }

    @GetMapping("/allArticles/{uuid}")
    public List<ArticleDTO> getAllArticlesFromUser(@PathVariable String uuid){

        logger.info("Tous les articles de " + uuid);
        return articleService.getAllArticlesFromUser(uuid);
    }


}
