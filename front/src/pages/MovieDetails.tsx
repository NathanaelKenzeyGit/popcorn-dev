import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import { apiCall, ApiError } from "../api/client";
import Alert from "../components/Alert";
import VersionBadge from "../components/VersionBadge";
import { formatScreening, formatYear } from "../dates";
import type { Movie, Screening } from "../types";
import WishButton from "../components/WishButton";
import Badge from "../components/ui/Badge";

// ! MovieDetails : la page d'un film ; lit l'id dans l'adresse et le passe à MovieInfo
function MovieDetails() {
    // ? L'identifiant du film se lit dans l'adresse : /films/2
    const params = useParams();
    const id = params.id ?? "";

    return (
        // ? La section ne limite plus la largeur : le bandeau doit pouvoir prendre tout l'écran
        <section>
            {/* ? key : un autre film, une fiche neuve, avec un état remis à zéro */}
            <MovieInfo key={id} id={id} />
        </section>
    );
}

const container = "mx-auto flex max-w-6xl flex-col gap-6 px-6 py-12";

// ! MovieInfo : la fiche du film (bandeau, synopsis, séances, cœur des envies)
function MovieInfo({ id }: { id: string }) {
    // ? null : pas encore reçu
    const [movie, setMovie] = useState<Movie | null>(null);
    const [movieScreenings, setMovieScreenings] = useState<Screening[]>([]);
    const [notFound, setNotFound] = useState(false);
    const [error, setError] = useState(false);

    // ! useEffect : charge le film et ses séances, à chaque changement d'id
    useEffect(() => {
        let ignore = false;

        // ! loadMovie : demande le film, puis les séances de la semaine, et garde celles de ce film
        async function loadMovie() {
            try {
                const receivedMovie = await apiCall<Movie>(`/api/movies/${id}`);
                // ? Les séances des 7 prochains jours, tous films confondus
                const weekScreenings = await apiCall<Screening[]>("/api/screenings");
                if (ignore) return;
                setMovie(receivedMovie);
                // ? On garde seulement les séances de ce film
                setMovieScreenings(weekScreenings.filter((screening) => screening.movie.id === receivedMovie.id));
            } catch (caught) {
                if (ignore) return;
                // ? 404 : le film n'existe pas ; le reste : une panne
                if (caught instanceof ApiError && caught.status === 404) {
                    setNotFound(true);
                } else {
                    setError(true);
                }
            }
        }

        loadMovie();
        // ? Nettoyage : une réponse arrivée trop tard ne remplace plus rien
        return () => {
            ignore = true;
        };
    }, [id]);

    if (notFound) {
        return (
            <div className={container}>
                <title>{"Film introuvable · Popcorn"}</title>
                <h1 className="page-title">Film introuvable</h1>
                <p>Ce film n'existe pas ou n'est plus à l'affiche.</p>
                <Link to="/films" className="btn btn-primary self-start">
                    Voir tous les films
                </Link>
            </div>
        );
    }
    if (error) {
        return (
            <div className={container}>
                <Alert type="error">Le film n'a pas pu être chargé. Réessayez plus tard.</Alert>
            </div>
        );
    }
    if (movie === null) {
        return (
            <div className={container}>
                <p>Chargement du film…</p>
            </div>
        );
    }
    return (
        <>
            <title>{`${movie.title} · Popcorn`}</title>
            <meta name="description" content={movie.synopsis} />

            <div className="relative overflow-hidden bg-neutral">
                {movie.poster && (
                    <img
                        src={movie.poster}
                        alt=""
                        className="absolute inset-0 h-full w-full object-cover opacity-20 blur-xl"
                    />
                )}
                {/* ? relative : le contenu passe au-dessus de l'image floue */}
                <div className="relative mx-auto flex max-w-6xl flex-col gap-8 px-6 py-12 md:flex-row md:items-end">
                    {movie.poster && (
                        <img
                            src={movie.poster}
                            alt={`Affiche de ${movie.title}`}
                            className="rounded-box aspect-2/3 w-2/3 object-cover md:w-64"
                        />
                    )}
                    <div className="flex flex-col gap-4">
                        <h1 className="page-title">{movie.title}</h1>
                        <p className="text-base-content/70">
                            {movie.director} ·{" "}
                            <time dateTime={movie.releaseDate}>{formatYear.format(new Date(movie.releaseDate))}</time> ·{" "}
                            {movie.duration} min
                        </p>
                        <ul className="flex flex-wrap gap-2" aria-label="Genres">
                            {movie.genres.map((genre) => (
                                <li key={genre}>
                                    <Badge variant="secondary">{genre}</Badge>
                                </li>
                            ))}
                        </ul>
                        <WishButton movieId={movie.id} />
                    </div>
                </div>
            </div>

            {/* ? Sous le bandeau : synopsis et séances, en deux colonnes à partir de md */}
            <div className="mx-auto grid max-w-6xl gap-10 px-6 py-12 md:grid-cols-2">
                <div className="flex flex-col gap-4">
                    <h2 className="section-title">Synopsis</h2>
                    <p className="max-w-prose">{movie.synopsis}</p>
                </div>
                <div className="flex flex-col gap-4">
                    <h2 className="section-title">Séances</h2>
                    {movieScreenings.length === 0 ? (
                        <p>Aucune séance cette semaine pour ce film.</p>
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
                </div>
            </div>
        </>
    );
}

export default MovieDetails;
