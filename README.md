# a26-web2-tp2-rgcg-rcm-gakm
TP2 — Déploiement avec Docker Compose

## Structure

Projet Maven multi-module :

```
pom.xml                            # parent (packaging pom)
service-web/                       # module : backend Spring Boot + frontend React
  pom.xml                          # build du front avec frontend-maven-plugin
  Dockerfile                       # build Maven puis exécution du jar (Tomcat intégré)
  frontend/                        # SPA React (Vite)
docker-compose-developpement.yaml  # composition de développement
docker-compose.yaml                # composition de production
```

Au build, Maven installe Node, lance `npm install` et `npm run build`, puis copie
`frontend/dist` dans `target/classes/static` : Tomcat sert le React à
`http://localhost:8080/index.html`, et le front appelle l'API avec des URL relatives.

## Prérequis

- Docker Desktop
- JDK 17 (uniquement pour builder sans Docker)

## Builder

À la racine du projet :

```
./mvnw package -Dmaven.test.skip=true
```

Le jar est produit dans `service-web/target/serviceweb.jar`. Ce n'est pas nécessaire
pour lancer les compositions : l'image Docker refait le build elle-même.

## Composition de développement

```
docker compose -f docker-compose-developpement.yaml up --build
```

| Service | Port | Usage |
|---|---|---|
| service-web | 8080 | site : http://localhost:8080/index.html |
| service-web | 5005 | débogage : IntelliJ « Remote JVM Debug », hôte `localhost`, port `5005` |
| db (MySQL) | 3306 | console BD : `localhost:3306`, base `debiledb`, utilisateur `user`, mot de passe `papillon` |

Arrêt : `docker compose -f docker-compose-developpement.yaml down`

## Composition de production

```
docker compose -f docker-compose.yaml up --build
```

Seul le port **8080** est publié (http://localhost:8080/index.html). La BD n'est
joignable que par le service web, et aucun port de débogage n'est ouvert.

Les données sont conservées dans le volume `mysql_data` :
`docker compose -f docker-compose.yaml down` les garde, `down -v` les supprime.

Les deux compositions utilisent le port 8080 : arrêter l'une avant de lancer l'autre.

## Comptes de test

Créés au démarrage (données de départ) :

| Courriel | Mot de passe | Rôle |
|---|---|---|
| jean.dupont@example.com | Password123! | user |
| marie.durand@example.com | MariePassword2024 | user |
| thomas.lefebvre@example.com | MySecretKey789* | admin |
