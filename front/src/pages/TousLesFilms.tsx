import CarteFilm from "../components/CarteFilm";
import TitreOnglet from "../components/TitreOnglet";
import { films } from "../donnees";

function TousLesFilms() {
    const filmsTries = [...films].sort((a, b) => a.titre.localeCompare(b.titre, "fr"));

    return (
        <section className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-12">
            <TitreOnglet titre="Tous les films" />
            <h1 className="titre-page">Tous les films</h1>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                {filmsTries.map((film) => (
                    <CarteFilm key={film.id} film={film} Titre="h2" />
                ))}
            </div>
        </section>
    );
}

export default TousLesFilms;
