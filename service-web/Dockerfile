# Étape 1 : build (Maven construit aussi le React via frontend-maven-plugin)
FROM eclipse-temurin:17-jdk AS build
WORKDIR /app
COPY .mvn/ .mvn
COPY mvnw pom.xml ./
RUN chmod +x mvnw && ./mvnw dependency:go-offline
COPY src/ ./src
COPY frontend/ ./frontend
RUN ./mvnw package -DskipTests

# Étape 2 : exécution
FROM eclipse-temurin:17-jre
WORKDIR /app
COPY --from=build /app/target/*.jar app.jar
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "app.jar"]