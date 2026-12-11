import { Link } from "react-router";

// ! NotFound : la page affichée quand l'adresse ne correspond à aucune route
function NotFound() {
    return (
        <div className="mx-auto flex container flex-col gap-6 px-6 py-12">
            <title>Page introuvable · Popcorn</title>
            <h1 className="page-title">Page introuvable</h1>
            <p>Cette page n'existe pas ou a été déplacée.</p>
            <Link to="/" className="btn btn-primary self-start">
                Retour à l'accueil
            </Link>
        </div>
    );
}

export default NotFound;
