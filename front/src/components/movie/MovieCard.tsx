import { Link } from "react-router";
import type { Movie } from "../../types";
import { Clapperboard, Clock } from "lucide-react";
import Badge from "../ui/Badge";
import MoviePoster from "./MoviePoster";

type MovieCardProps = {
    movie: Movie;
    // ? Niveau du titre de la carte : 3 par défaut (sous un h2), 2 quand la grille est juste sous le h1
    headingLevel?: 2 | 3;
};

// ! MovieCard : la carte d'un film dans une liste (affiche ou visuel de remplacement, titre, réalisateur, durée, genres, lien vers sa fiche)
function MovieCard({ movie, headingLevel = 3 }: MovieCardProps) {
    // ? Une variable qui commence par une majuscule s'utilise comme une balise en JSX
    const Heading = headingLevel === 2 ? "h2" : "h3";

    return (
        <article className="card card-border bg-base-100">
            <figure>
                {/* ? alt vide : le titre de la carte est juste en dessous, inutile de le lire deux fois */}
                <MoviePoster src={movie.poster} alt="" />
            </figure>
            <div className="card-body">
                <Heading className="card-title">{movie.title}</Heading>
                <div className="flex flex-col gap-1 text-base-content/70">
                    <p className="flex items-center gap-2">
                        <Clapperboard size={16} aria-hidden={true} />
                        {movie.director}
                    </p>
                    <p className="flex items-center gap-2">
                        <Clock size={16} aria-hidden={true} />
                        {movie.duration} min
                    </p>
                    <ul className="flex flex-wrap gap-2" aria-label="Genres">
                        {/* ? Le genre sert de key : un film n'a pas deux fois le même */}
                        {movie.genres.map((genre) => (
                            <li key={genre}>
                                <Badge variant="secondary">{genre}</Badge>
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="card-actions ">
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
