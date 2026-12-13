const URL_BASE = "/connexion";
const CLE = "UtilisateurConnecté";

// Récupère l'utilisateur connecté depuis la session du backend
export async function getUserConnected() {

    const response = await fetch(`${URL_BASE}/me`, {
        method: "GET",
        credentials: "include"
    });

    if (response.status === 401) return null;

    const body = await response.json();

    if (!response.ok) throw new Error(body.message);

    return body;
}

// Déconnexion côté serveur
export async function logout() {

    const response = await fetch(`${URL_BASE}/logout`, {
        method: "POST",
        credentials: "include"
    });

    if (!response.ok) {
        const body = await response.json();
        throw new Error(body.message);
    }
}
export async function findUser(email, password){
    const response = await fetch(`${URL_BASE}`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        credentials: "include",
        body: JSON.stringify({
            email: email,
            password: password
        })
    });

    const body = await response.json();

    if (!response.ok) {
        throw new Error(body.message || body.detail || "Erreur de connexion");
    }

    return body;

}
