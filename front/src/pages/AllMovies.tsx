import { useEffect, useState } from "react";
import { apiCall } from "../api/client";
import Alert from "../components/Alert";
import MovieCard from "../components/MovieCard";
import type { Movie } from "../types";

// ! AllMovies : la page « Tous les films »
function AllMovies() {
    // ? null : pas encore reçu
    const [movies, setMovies] = useState<Movie[] | null>(null);
    const [error, setError] = useState(false);

    // ! useEffect : au montage, charge tous les films à l'affiche
    useEffect(() => {
        let ignore = false;

        // ! loadMovies : demande les films au serveur
        async function loadMovies() {
            try {
                // ? Déjà triés par titre : c'est la requête SQL qui trie
                const receivedMovies = await apiCall<Movie[]>("/api/movies");
                if (!ignore) setMovies(receivedMovies);
            } catch {
                if (!ignore) setError(true);
            }
        }

        loadMovies();
        // ? Nettoyage : une réponse arrivée trop tard ne remplace plus rien
        return () => {
            ignore = true;
        };
    }, []);

    return (
        <section className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-12">
            <title>Tous les films · Popcorn</title>
            <meta name="description" content="Tous les films à l'affiche au Popcorn, cinéma indépendant à Lyon." />
            <h1 className="page-title">Tous les films</h1>
            <MovieGrid movies={movies} error={error} />
        </section>
    );
}

type MovieGridProps = {
    movies: Movie[] | null;
    error: boolean;
};

// ! MovieGrid : affiche l'erreur, le chargement, « aucun film » ou la grille de cartes
function MovieGrid({ movies, error }: MovieGridProps) {
    if (error) {
        return <Alert type="error">Les films n'ont pas pu être chargés. Réessayez plus tard.</Alert>;
    }

    if (movies === null) {
        return <p>Chargement des films…</p>;
    }

    if (movies.length === 0) {
        return <p>Aucun film à l'affiche pour le moment.</p>;
    }

    return (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {movies.map((movie) => (
                <MovieCard key={movie.id} movie={movie} />
            ))}
        </div>
    );
}

export default AllMovies;
