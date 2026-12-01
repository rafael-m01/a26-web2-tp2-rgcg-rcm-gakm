package a26web2tp2partie1rgcgrcmgakm.backend.echanges.exception;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.HttpStatus;
import org.springframework.http.converter.HttpMessageNotReadableException;
import org.springframework.web.HttpRequestMethodNotSupportedException;
import org.springframework.web.bind.MissingServletRequestParameterException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import org.springframework.web.servlet.resource.NoResourceFoundException;

@RestControllerAdvice
public class GestionnaireErreurs {

    private final Logger logger = LoggerFactory.getLogger(GestionnaireErreurs.class);


    @ExceptionHandler(PropositionInvalideException.class)
    @ResponseStatus(HttpStatus.BAD_REQUEST)
    public ErreurEchange gererMauvaiseRequete(PropositionInvalideException ex){
        return new ErreurEchange(ex.getMessage());
    }

    @ExceptionHandler(PropositionNotFoundException.class)
    @ResponseStatus(HttpStatus.NOT_FOUND)
    public ErreurEchange gererIntrouvable(PropositionNotFoundException ex){
        return new ErreurEchange(ex.getMessage());
    }

    @ExceptionHandler(HttpMessageNotReadableException.class)
    @ResponseStatus(HttpStatus.BAD_REQUEST)
    public ErreurEchange gererRequeteInvalide(HttpMessageNotReadableException ex){
        return new ErreurEchange("Le corps de la requête est invalide.");
    }

    @ExceptionHandler(MissingServletRequestParameterException.class)
    @ResponseStatus(HttpStatus.BAD_REQUEST)
    public ErreurEchange gererParametreManquant(MissingServletRequestParameterException ex){
        return new ErreurEchange("Paramètre manquant : " + ex.getParameterName());
    }

    @ExceptionHandler(DroitRefuseException.class)
    @ResponseStatus(HttpStatus.FORBIDDEN)
    public ErreurEchange handleDroitRefuse(DroitRefuseException ex) {
        return new ErreurEchange("Autorisation necessaire manquante : " + ex.getMessage());
    }

    @ExceptionHandler(Exception.class)
    @ResponseStatus(HttpStatus.INTERNAL_SERVER_ERROR)
    public ErreurEchange gererErreur(Exception ex){
        logger.error("Erreur inattendue", ex);
        return new ErreurEchange("Erreur interne du serveur.");
    }

    @ExceptionHandler(NoResourceFoundException.class)
    @ResponseStatus(HttpStatus.NOT_FOUND)
    public ErreurEchange gererRessource(Exception ex){
        return new ErreurEchange("Ressource introuvable.");
    }

    @ExceptionHandler(HttpRequestMethodNotSupportedException.class)
    @ResponseStatus(HttpStatus.METHOD_NOT_ALLOWED)
    public ErreurEchange gererMethode(Exception ex){
        return new ErreurEchange("Méthode non permise.");
    }

}
