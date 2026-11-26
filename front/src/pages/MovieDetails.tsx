import { Link, useParams } from "react-router";
import VersionBadge from "../components/VersionBadge";
import { formatYear, formatScreening } from "../dates";
import { movies, screenings } from "../data";

function MovieDetails() {
    const { id } = useParams();
    const movie = movies.find((m) => m.id === Number(id));

    if (!movie) {
        return (
            <section className="mx-auto flex max-w-6xl flex-col items-start gap-6 px-6 py-12">
                <h1 className="page-title">Film introuvable</h1>
                <p>Ce film n'existe pas ou n'est plus à l'affiche.</p>
                <Link to="/films" className="btn btn-primary">
                    Voir tous les films
                </Link>
            </section>
        );
    }

    const movieScreenings = screenings
        .filter((screening) => screening.movie.id === movie.id)
        .sort((a, b) => a.startsAt.localeCompare(b.startsAt));

    return (
        <section className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-12">
            <h1 className="page-title">{movie.title}</h1>
            <p className="text-base-content/70">
                {movie.director},{" "}
                <time dateTime={movie.releaseDate}>{formatYear.format(new Date(movie.releaseDate))}</time>, {movie.duration}{" "}
                min
            </p>
            <ul className="flex flex-wrap gap-2" aria-label="Genres">
                {movie.genres.map((genre) => (
                    <li key={genre} className="badge badge-ghost">
                        {genre}
                    </li>
                ))}
            </ul>
            <p className="max-w-prose">{movie.synopsis}</p>

            <h2 className="section-title">Séances</h2>
            {movieScreenings.length === 0 ? (
                <p>Aucune séance programmée pour ce film.</p>
            ) : (
                <ul className="list">
                    {movieScreenings.map((screening) => (
                        <li key={screening.id} className="list-row items-center">
                            <p className="list-col-grow">
                                <time dateTime={screening.startsAt}>
                                    {formatScreening.format(new Date(screening.startsAt))}
                                </time>
                                , salle {screening.room.name}
                            </p>
                            <VersionBadge version={screening.version} />
                        </li>
                    ))}
                </ul>
            )}
        </section>
    );
}

export default MovieDetails;
