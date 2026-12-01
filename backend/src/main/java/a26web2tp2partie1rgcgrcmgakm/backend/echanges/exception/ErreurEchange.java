package a26web2tp2partie1rgcgrcmgakm.backend.echanges.exception;

public class ErreurEchange {

    private String message;

    public ErreurEchange(String message){
        this.message = message;
    }

    public String getMessage(){
        return message;
    }
    public void setMessage(String message){
        this.message = message;
    }
}
