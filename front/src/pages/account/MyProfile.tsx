import { useState } from "react";
import { useNavigate } from "react-router";
import { apiCall, ApiError } from "../../api/client";
import Alert from "../../components/ui/Alert";
import { useAuth } from "../../auth/useAuth";

// ! MyProfile : la page du compte, les informations du membre et la suppression de son compte
// ? Protégée par ProtectedRoute dans App.tsx ; aucune requête : pseudo et e-mail sont déjà dans le contexte
function MyProfile() {
    const { user, refreshUser } = useAuth();
    const navigate = useNavigate();
    const [error, setError] = useState("");

    // ? Pour TypeScript, user peut valoir null : après ce return, il sait que non
    // ? Placé après les hooks : un hook ne s'appelle jamais après un return
    if (!user) {
        return null;
    }

    // ? Le gérant ne peut pas supprimer son compte : sans lui, plus personne ne gère la programmation
    const isManager = user.roles.includes("ROLE_MANAGER");

    // ! deleteUser : demande confirmation, supprime le compte, puis retour à l'accueil
    async function deleteUser() {
        // ? window.confirm bloque la page et renvoie true (OK) ou false (Annuler)
        if (
            !window.confirm(
                "Voulez-vous vraiment supprimer votre compte ? Vos envies seront effacées aussi. Cette action est irréversible."
            )
        ) {
            return;
        }
        setError("");
        try {
            // ? Pas d'id : le serveur supprime le compte de la session
            await apiCall("/api/current-user", { method: "DELETE" });
            // ? navigate avant refreshUser : sinon ProtectedRoute voit user à null et renvoie à la connexion
            navigate("/");
            await refreshUser();
        } catch (caught) {
            // ? 403 : le serveur refuse (compte du gérant), on affiche son message
            if (caught instanceof ApiError && caught.status === 403) {
                setError(caught.message);
            } else {
                setError("La suppression de votre compte a échoué. Veuillez réessayer plus tard.");
            }
        }
    }

    return (
        <section className="container mx-auto flex flex-col gap-6 px-6 py-12">
            <title>Mon profil · Popcorn</title>
            <h1 className="page-title">Mon profil</h1>
            <h2 className="section-title">Mes informations</h2>
            <p>Pseudo : {user.nickname}</p>
            <p>E-mail : {user.email}</p>
            <h2 className="section-title">Supprimer mon compte</h2>
            {/* ? Le gérant lit pourquoi, le membre voit l'avertissement et le bouton */}
            {isManager ? (
                <p> Le compte du gérant ne peut pas être supprimé.</p>
            ) : (
                // ? Le fragment regroupe les trois éléments sans ajouter de balise
                <>
                    <p>Votre compte et vos envies seront effacés. Cette action est définitive.</p>
                    {error && <Alert type="error">{error}</Alert>}
                    <button type="button" className="btn btn-error self-start" onClick={deleteUser}>
                        Supprimer mon compte
                    </button>
                </>
            )}
        </section>
    );
}

export default MyProfile;
