import {useState} from "react";
import Card from '@mui/material/Card';
import Box from "@mui/material/Box";
import {Button} from "@mui/material";
import WestTwoToneIcon from '@mui/icons-material/WestTwoTone';
import Alert from '@mui/material/Alert';
import CheckIcon from '@mui/icons-material/Check';
import {emailValide, validationAvantCreation} from "../../utils/admin/httpAdmin.js";



/**
 * Affiche le formulaire de création d'un utilisateur
 * Il permet de saisir les informations d'un nouvel utilisateur,
 * de vérifier les données saisies et de transmettre les informations
 * au composant parent pour créer le compte
 *
 * @param {Function} onCreer
 * @param {Function} onAnnuler
 * @param {Function} setErreur
 * @param {string} erreur
 * @returns {JSX.Element} Le formulaire de création d'un utilisateur
 */
export default function UserFromulaire({onCreer, onAnnuler, setErreur, erreur, users}) {

    const [formData, setFormData] = useState({
        noms:"",
        prenoms:"",
        email:"",
        password:"",
        role:"user",
    })
    const [succes, setSucces] = useState(false)

    const handleChange = (e) =>{
        const {name, value} = e.target
        setFormData({...formData, [name]:value})

        if (erreur) setErreur("")
    }

    const handleSubmit = async (e) =>{
        e.preventDefault()

        if (formData.noms.trim() === ""){
            setErreur("le nom est obligatoire !")
            return
        }

        if (formData.prenoms.trim() === ""){
            setErreur("le prenom est obligatoire !")
            return
        }


        if(!emailValide(formData.email)){
            setErreur("Veuillez saisir une adresse email correct")
            return;
        }

        if (formData.password.length < 4){
            setErreur("Le mot de passe doit avoir minimum 4 caractere")
            return;
        }

        const existeDeja = validationAvantCreation(formData.email, users);

        if (existeDeja) {
            setErreur(existeDeja);
            return;
        }

        const resultat = await onCreer({
            nom: formData.noms,
            prenom: formData.prenoms,
            email: formData.email,
            password: formData.password,
            role: formData.role
        })

        if (resultat){
            setFormData({
                noms: "",
                prenoms: "",
                email: "",
                password: "",
                role: "utilisateur"
            })

            setErreur("")
            setSucces(true)
            setTimeout( onAnnuler, 800)
        }
    }

    return (

                <>
                    <div className="title-returnArrow">
                        <h1>Creation d'un utilisateur</h1>
                        <Button variant="text" style={{fontWeight:'bold'}} onClick={onAnnuler}>
                            <WestTwoToneIcon/>
                            Retourner vers la listes utilisateurs
                        </Button>
                    </div>

                    <Box sx={{
                        display:'flex',
                        flexDirection: 'column',
                        justifyContent: 'center',
                        alignItems:'center',
                        minHeight:'100vh',
                        width:'100%',
                        boxSizing: 'border-box',
                        backgroundColor:'#f5f5f5'}}>
                        {succes && <Alert sx={{fontSize:18, fontWeight:'bold'}} icon={<CheckIcon fontSize="inherit" />} severity="success">
                            Utilisateur cree avec succès
                        </Alert>}
                        <Card elevation={8} sx={{width: '100%', maxWidth: 500, p:2, py:5 }} className="create-user">
                            <form onSubmit={handleSubmit}>
                                {erreur && <h3 style={{color:"red", fontWeight:"bold", textAlign:"center"}}>{erreur}</h3>}
                                <div className="input-form">
                                    <input type="text" placeholder="Noms" name="noms"
                                           value={formData.noms} onChange={handleChange}
                                           style={{border: erreur && erreur.includes('nom') ? '1px solid red' : ''}}/>

                                    <input type="text" placeholder="Prenoms" name="prenoms"
                                           value={formData.prenoms} onChange={handleChange}
                                           style={{border: erreur && erreur.includes('prenom') ? '1px solid red' : ''}}/>
                                    <input type="text" placeholder="E-mail" name="email"
                                           value={formData.email} onChange={handleChange}
                                           style={{border: erreur && erreur.includes('email') ? '1px solid red' : ''}}/>
                                    <input type="password" placeholder="Password" name="password"
                                           value={formData.password} onChange={handleChange}
                                           style={{border: erreur && erreur.includes('4') ? '1px solid red' : ''}}/>
                                </div>
                                <select name="role" value={formData.role} onChange={handleChange}>
                                    <option value="user">utilisateur</option>
                                    <option value="admin">administrateur</option>
                                </select>
                                <div className="btn-cancel-submit">
                                    <Button variant="contained" onClick={onAnnuler} style={{backgroundColor:"red", color:"white"}}>
                                        Annuler
                                    </Button>
                                    <Button variant="contained" type="submit" style={{ color:"white"}}>
                                        Creer
                                    </Button>
                                </div>
                            </form>
                        </Card>
                    </Box>

                </>
    );
}
