import { Link } from "react-router";
import type { Movie } from "../types";

type MovieCardProps = {
    movie: Movie;
};

// ! MovieCard : la carte d'un film dans une liste (affiche si elle existe, titre, réalisateur, durée, lien vers sa fiche)
function MovieCard({ movie }: MovieCardProps) {
    return (
        <article className="card card-border bg-base-100">
            {movie.poster && (
                <figure>
                    <img src={movie.poster} alt="" className="aspect-2/3 w-full object-cover" />
                </figure>
            )}
            <div className="card-body">
                <h3 className="card-title">{movie.title}</h3>
                <p className="text-base-content/70">
                    {movie.director}, {movie.duration} min
                </p>
                <div className="card-actions">
                    <Link
                        to={`/films/${movie.id}`}
                        className="btn btn-outline btn-primary"
                        aria-label={`Voir la fiche de ${movie.title}`}
                    >
                        Voir la fiche
                    </Link>
                </div>
            </div>
        </article>
    );
}

export default MovieCard;
