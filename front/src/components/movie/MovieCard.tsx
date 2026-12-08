import { Link } from "react-router";
import type { Movie } from "../../types";

type MovieCardProps = {
    movie: Movie;
    // ? Niveau du titre de la carte : 3 par défaut (sous un h2), 2 quand la grille est juste sous le h1
    headingLevel?: 2 | 3;
};

// ! MovieCard : la carte d'un film dans une liste (affiche si elle existe, titre, réalisateur, durée, lien vers sa fiche)
function MovieCard({ movie, headingLevel = 3 }: MovieCardProps) {
    // ? Une variable qui commence par une majuscule s'utilise comme une balise en JSX
    const Heading = headingLevel === 2 ? "h2" : "h3";

    return (
        <article className="card card-border bg-base-100">
            {movie.poster && (
                <figure>
                    <img src={movie.poster} alt="" className="aspect-2/3 w-full object-cover" />
                </figure>
            )}
            <div className="card-body">
                <Heading className="card-title">{movie.title}</Heading>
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
