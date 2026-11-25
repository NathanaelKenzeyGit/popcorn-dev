import { Link, useParams } from "react-router";
import PastilleVersion from "../components/PastilleVersion";
import { formatAnnee, formatSeance } from "../dates";
import { films, seances } from "../donnees";
import TitreOnglet from "../components/TitreOnglet";
import BandeauServices from "../components/BandeauServices";

function FicheFilm() {
    const { id } = useParams();
    const film = films.find((f) => f.id === Number(id));

    if (!film) {
        return (
            <section className="mx-auto flex max-w-6xl flex-col items-start gap-6 px-6 py-12">
                <TitreOnglet titre="Film introuvable" />
                <h1 className="titre-page">Film introuvable</h1>
                <p>Ce film n'existe pas ou n'est plus à l'affiche.</p>
                <Link to="/films" className="btn btn-primary">
                    Voir tous les films
                </Link>
            </section>
        );
    }

    const seancesDuFilm = seances
        .filter((seance) => seance.film.id === film.id)
        .sort((a, b) => a.dateHeureDebut.localeCompare(b.dateHeureDebut));

    return (
        <>
            <section className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-12">
                <TitreOnglet titre={film.titre} />
                <h1 className="titre-page">{film.titre}</h1>
                <p className="text-base-content/70">
                    {film.realisateur},{" "}
                    <time dateTime={film.dateSortie}>{formatAnnee.format(new Date(film.dateSortie))}</time>,{" "}
                    {film.duree} min
                </p>
                <ul className="flex flex-wrap gap-2" aria-label="Genres">
                    {film.genres.map((genre) => (
                        <li key={genre} className="badge badge-ghost">
                            {genre}
                        </li>
                    ))}
                </ul>
                <p className="max-w-prose">{film.synopsis}</p>

                <h2 className="titre-section">Séances</h2>
                {seancesDuFilm.length === 0 ? (
                    <p>Aucune séance programmée pour ce film.</p>
                ) : (
                    <ul className="list">
                        {seancesDuFilm.map((seance) => (
                            <li key={seance.id} className="list-row items-center">
                                <p className="list-col-grow">
                                    <time dateTime={seance.dateHeureDebut}>
                                        {formatSeance.format(new Date(seance.dateHeureDebut))}
                                    </time>
                                    , salle {seance.salle.nom}
                                </p>
                                <PastilleVersion version={seance.version} />
                            </li>
                        ))}
                    </ul>
                )}
            </section>
            <BandeauServices />
        </>
    );
}

export default FicheFilm;
