import type { ReactNode } from "react";
import { Navigate } from "react-router";
import { useAuth } from "./useAuth";

type ProtectedRouteProps = {
    // ? Le rôle exigé (ex. "ROLE_MANAGER") ; sans rôle, être connecté suffit
    role?: string;
    // ? La page protégée
    children: ReactNode;
};

// ! ProtectedRoute : n'affiche la page que si quelqu'un est connecté (et a le rôle demandé), sinon redirige ou refuse
// ? Le vrai contrôle est côté Symfony (access_control) : ce garde évite seulement
// ? d'afficher une page qui ne recevrait que des refus (401 ou 403)
function ProtectedRoute({ role, children }: ProtectedRouteProps) {
    const { user, loading } = useAuth();

    // ? En premier : au rechargement, user vaut null tant que le serveur n'a pas répondu
    if (loading) {
        return <p className="p-8">Chargement…</p>;
    }
    // ? Personne de connecté : direction la connexion ; replace évite que « Retour » ramène ici
    if (!user) {
        return <Navigate to="/connexion" replace />;
    }
    // ? Connecté, mais sans le rôle demandé par la route
    if (role && !user.roles.includes(role)) {
        return <p className="p-8">Cette page est réservée au gérant.</p>;
    }
    // ? Tout est bon : on affiche la page
    return children;
}

export default ProtectedRoute;
