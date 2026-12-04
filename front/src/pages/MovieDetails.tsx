import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import { apiCall, ApiError } from "../api/client";
import Alert from "../components/Alert";
import VersionBadge from "../components/VersionBadge";
import { formatScreening, formatYear } from "../dates";
import type { Movie, Screening } from "../types";

function MovieDetails() {
    // ? L'identifiant du film se lit dans l'adresse : /films/2
    const params = useParams();
    const id = params.id ?? "";

    return (
        <section className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-12">
            {/* ? key : un autre film, une fiche neuve, avec un état remis à zéro */}
            <MovieInfo key={id} id={id} />
        </section>
    );
}

function MovieInfo({ id }: { id: string }) {
    // ! null : pas encore reçu
    const [movie, setMovie] = useState<Movie | null>(null);
    const [movieScreenings, setMovieScreenings] = useState<Screening[]>([]);
    const [notFound, setNotFound] = useState(false);
    const [error, setError] = useState(false);

    useEffect(() => {
        let ignore = false;

        async function loadMovie() {
            try {
                const receivedMovie = await apiCall<Movie>(`/api/movies/${id}`);
                // ! Les séances des 7 prochains jours, tous films confondus
                const weekScreenings = await apiCall<Screening[]>("/api/screenings");
                if (ignore) return;
                setMovie(receivedMovie);
                // ! On garde seulement les séances de ce film
                setMovieScreenings(weekScreenings.filter((screening) => screening.movie.id === receivedMovie.id));
            } catch (caught) {
                if (ignore) return;
                // ! 404 : le film n'existe pas ; le reste : une panne
                if (caught instanceof ApiError && caught.status === 404) {
                    setNotFound(true);
                } else {
                    setError(true);
                }
            }
        }

        loadMovie();
        // ! Nettoyage : une réponse arrivée trop tard ne remplace plus rien
        return () => {
            ignore = true;
        };
    }, [id]);

    if (notFound) {
        return (
            <>
                <title>{"Film introuvable · Popcorn"}</title>
                <h1 className="page-title">Film introuvable</h1>
                <p>Ce film n'existe pas ou n'est plus à l'affiche.</p>
                <Link to="/films" className="btn btn-primary self-start">
                    Voir tous les films
                </Link>
            </>
        );
    }
    if (error) {
        return <Alert type="error">Le film n'a pas pu être chargé. Réessayez plus tard.</Alert>;
    }
    if (movie === null) {
        return <p>Chargement du film…</p>;
    }
    return (
        <>
            {/* ? Une seule chaîne : <title> n'accepte qu'un seul texte, d'où le template literal */}
            <title>{`${movie.title} · Popcorn`}</title>
            {/* ? Le synopsis du film sert de description : chaque fiche a la sienne */}
            <meta name="description" content={movie.synopsis} />

            <h1 className="page-title">{movie.title}</h1>
            <p className="text-base-content/70">
                {movie.director},{" "}
                <time dateTime={movie.releaseDate}>{formatYear.format(new Date(movie.releaseDate))}</time>
                {movie.duration} min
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
        </>
    );
}

export default MovieDetails;
