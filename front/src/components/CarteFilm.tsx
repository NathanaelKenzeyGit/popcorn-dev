import { Link } from "react-router";
import type { Film } from "../types";

type CarteFilmProps = {
    film: Film;
};

function CarteFilm({ film }: CarteFilmProps) {
    return (
        <article className="card card-border bg-base-100">
            <div className="card-body">
                <h3 className="card-title">{film.titre}</h3>
                <p className="text-base-content/70">
                    {film.realisateur}, {film.duree} min
                </p>
                <div className="card-actions">
                    <Link
                        to={`/films/${film.id}`}
                        className="btn btn-outline btn-primary"
                        aria-label={`Voir la fiche de ${film.titre}`}
                    >
                        Voir la fiche
                    </Link>
                </div>
            </div>
        </article>
    );
}

export default CarteFilm;
