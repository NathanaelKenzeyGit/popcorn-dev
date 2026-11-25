import BandeauChiffres from "../components/BandeauChiffres";
import BandeauServices from "../components/BandeauServices";
import CarteFilm from "../components/CarteFilm";
import Hero from "../components/Hero";
import { films, salles } from "../donnees";

function Accueil() {
    const places = salles.reduce((total, salle) => total + salle.capacite, 0);

    const chiffres = [
        { libelle: "Salles", valeur: salles.length },
        { libelle: "Places au total", valeur: places },
        { libelle: "Films à l'affiche", valeur: films.length },
    ];

    return (
        <>
            <Hero
                titre="Popcorn"
                texte="Le cinéma indépendant du quartier : deux salles, des films choisis."
                lien="/programmation"
                libelleLien="Voir la programmation"
            />

            <BandeauChiffres chiffres={chiffres} />

            <section className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-12">
                <h2 className="titre-section">À l'affiche</h2>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {films.map((film) => (
                        <CarteFilm key={film.id} film={film} />
                    ))}
                </div>
            </section>

            <BandeauServices />
        </>
    );
}
export default Accueil;
