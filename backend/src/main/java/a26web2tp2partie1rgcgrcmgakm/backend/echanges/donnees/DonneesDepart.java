package a26web2tp2partie1rgcgrcmgakm.backend.echanges.donnees;

import a26web2tp2partie1rgcgrcmgakm.backend.admin.repository.UsersRepository;
import a26web2tp2partie1rgcgrcmgakm.backend.echanges.entity.Proposition;
import a26web2tp2partie1rgcgrcmgakm.backend.echanges.entity.StatutProposition;
import a26web2tp2partie1rgcgrcmgakm.backend.echanges.repository.PropositionRepository;
import a26web2tp2partie1rgcgrcmgakm.backend.utilisateurs.entity.Article;
import a26web2tp2partie1rgcgrcmgakm.backend.utilisateurs.entity.Wish;
import a26web2tp2partie1rgcgrcmgakm.backend.utilisateurs.repository.ArticleRepository;
import a26web2tp2partie1rgcgrcmgakm.backend.utilisateurs.repository.WishRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.context.event.ApplicationReadyEvent;
import org.springframework.context.event.EventListener;
import org.springframework.stereotype.Component;

import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

/**
 * Données de départ du module d'échanges.
 * Les articles (entité Article du module utilisateurs) appartiennent aux utilisateurs
 * de départ du module d'administration, retrouvés par email. S'exécute une fois le démarrage
 * complet terminé, pour que ces utilisateurs existent déjà.
 */
@Component
public class DonneesDepart {

    private static final String EMAIL_JEAN = "jean.dupont@example.com";
    private static final String EMAIL_MARIE = "marie.durand@example.com";
    private static final String DESCRIPTION_DEPART = "Échange de départ";

    private final Logger logger = LoggerFactory.getLogger(DonneesDepart.class);
    private final PropositionRepository propositionRepository;
    private final ArticleRepository articleRepository;
    private final UsersRepository usersRepository;
    private final WishRepository wishRepository;

    public DonneesDepart(PropositionRepository propositionRepository, ArticleRepository articleRepository,WishRepository wishRepository, UsersRepository usersRepository) {
        this.propositionRepository = propositionRepository;
        this.articleRepository = articleRepository;
        this.usersRepository = usersRepository;
        this.wishRepository = wishRepository;
    }

    @EventListener(ApplicationReadyEvent.class)
    public void initialiser() {
        if (articleRepository.count() > 0) {
            logger.info("Données de départ déjà présentes");
            return;
        }
        String uuidJean = uuidUtilisateur(EMAIL_JEAN);
        String uuidMarie = uuidUtilisateur(EMAIL_MARIE);

        Article velo = creerArticle("Vélo", "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR2t2ysZlSpUPS4HkbaJNGcKBalDtVriZtHCTZqk8-Vsw&s", 30, "Vélo en bon état", "bon", uuidJean);
        Article bubbleTea = creerArticle("Bubble tea", "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTs4FjTbBXCNNKZRqnV_iG9TywNjHED2y5Gzx0DU07xRQ&s=10", 20, "Bubble tea rafraîchissant", "neuf", uuidJean);
        Article bmw = creerArticle("BMW", "https://www.autoaubaine.com/actualite-automobile/images-automobiles/56742.jpg", 80, "Voiture miniature BMW", "très bon", uuidJean);
        Article hamac = creerArticle("Hamac", "https://media.adeo.com/mkp/c88fc698a135417dbe8e6428ef948bbb/media.png?width=3000&height=3000&format=jpg&quality=80&fit=bounds", 40, "Hamac confortable pour extérieur", "neuf", uuidJean);

        Article lambo = creerArticle("Lambo", "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQPN96Gca_W-_HJRw0WTz04qGFM6fiAvKK0hd7h70TZ1A&s=10", 100, "Modèle réduit Lamborghini", "très bon", uuidMarie);
        Article latte = creerArticle("Latte Vanille", "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR1MSmecx7CLkVAeXtd6MOLN3ru-D20D1DPDkTaCmeC6w&s=10", 30, "Café latte saveur vanille", "neuf", uuidMarie);
        Article niche = creerArticle("Niche", "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQbSPZKj30juB1UtAHtKqUM2wQJvTTjtmFyKdk8c46rZw&s=10", 45, "Niche pour chien en bois", "bon", uuidMarie);
        Article aspirateur = creerArticle("Aspirateur", "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRYvTkwDl6exWJQohPyW194dPVsU9VCaBBRJAFizrN8mw&s=10", 30, "Aspirateur traîneau performant", "occasion", uuidMarie);

        creerWish("Moulin à café manuel","https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSdxtZ5phALRFCWOeECgmO7tOjsepvCQA2YNeoBIvxZqQ&s=10",uuidJean);
        creerWish("Cafetière à piston (French Press)","https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRrGG6GmJVH9ki4j6qMEMK_4Y8MQ8RDMhbIsqOi8J-1CQ&s=10",uuidJean);
        creerWish("Tasse isotherme en céramique","https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRTgg9HxeOjUzLx4ug6dtUTnUtnMJj3vlXCGDBUJctlNw&s",uuidJean);

        creerWish("Sac à dos de randonnée 30L","https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTEqwJGtB1vxg7zRBUPyiDoHii5JhpWVkKb98SCg9LGsA&s=10",uuidMarie);
        creerWish("Bâtons de marche télescopiques","https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQe0D1dtK_92JADIjnIpzLhQlbQU-7VGIfH56wiD4fUTw&s=10",uuidMarie);
        creerWish("Gourde isotherme 1L","https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT2jg2KpROiV4LeJAPNJKCtsxnnR5IS_UQ1Ec9IAYIg-Q&s",uuidMarie);
        creerWish("Chaussures de trail imperméables","https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRGl5F7hrVzcD0yrw_8Cv8il7ZAV-In--TSl3yiwVSCyg&s=10",uuidMarie);


        // Proposition 1 : Jean offre son vélo et demande le latte de Marie
        Proposition proposition1 = propositionRepository.save(new Proposition(
                StatutProposition.EN_ATTENTE,
                uuidJean,
                uuidMarie,
                new ArrayList<>(List.of(velo.getUuid())),
                new ArrayList<>(List.of(latte.getUuid())),
                DESCRIPTION_DEPART,
                null));
        logger.info("Proposition créée : " + proposition1);

        // Proposition 2 : Marie offre sa niche et demande le hamac de Jean
        Proposition proposition2 = propositionRepository.save(new Proposition(
                StatutProposition.EN_ATTENTE,
                uuidMarie,
                uuidJean,
                new ArrayList<>(List.of(niche.getUuid())),
                new ArrayList<>(List.of(hamac.getUuid())),
                DESCRIPTION_DEPART,
                null));
        logger.info("Proposition créée : " + proposition2);
    }

    /** Cherche l'uuid d'un utilisateur de départ par son email. */
    private String uuidUtilisateur(String email) {
        return usersRepository.findByEmailIgnoreCase(email)
                .orElseThrow(() -> new IllegalStateException("Utilisateur de départ introuvable : " + email))
                .getUuid();
    }

    /** Enregistre un article de test et le journalise. */
    private Article creerArticle(String titre, String src, int unites, String description, String etat, String proprietaire) {
        // Génération d'un UUID unique pour l'article et passage de tous les paramètres du constructeur
        Article article = articleRepository.save(new Article(UUID.randomUUID().toString(), titre, src, unites, description, etat, proprietaire));
        logger.info("Article créé : " + article);
        return article;
    }
    
    private void creerWish(String titre, String src, String proprietaire) {

        Wish wish = wishRepository.save(new Wish(UUID.randomUUID().toString(),titre,src,proprietaire));
        logger.info("wish creéé" + wish );

    }
}
