import { Link } from "react-router";
import TitreOnglet from "../components/TitreOnglet";
function PageIntrouvable() {
    return (
        <section className="mx-auto flex max-w-6xl flex-col items-start gap-6 px-6 py-12">
            <TitreOnglet titre="Page introuvable" />
            <h1 className="titre-page">Page introuvable</h1>
            <p>Cette page n'existe pas ou a changé d'adresse.</p>
            <Link to="/" className="btn btn-primary">
                Retour à l'accueil
            </Link>
        </section>
    );
}

export default PageIntrouvable;
