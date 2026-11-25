import Hero from "../components/Hero";

function Accueil() {
    return (
        <Hero
            titre="Popcorn"
            texte="Le cinéma indépendant du quartier : deux salles, des films choisis."
            lien="/programmation"
            libelleLien="Voir la programmation"
        />
    );
}
export default Accueil;
