import { useEffect, useState } from "react";
import { apiCall } from "../../api/client";
import Alert from "../../components/ui/Alert";
import MovieCard from "../../components/movie/MovieCard";
import MovieGrid from "../../components/movie/MovieGrid";
import type { Movie } from "../../types";

// ! AllMovies : la page « Tous les films »
function AllMovies() {
    // ? null : pas encore reçu
    const [movies, setMovies] = useState<Movie[] | null>(null);
    const [error, setError] = useState(false);

    // ! useEffect : au montage, charge tous les films à l'affiche
    useEffect(() => {
        // ! loadMovies : demande les films au serveur
        async function loadMovies() {
            try {
                // ? Déjà triés par titre : c'est la requête SQL qui trie
                const receivedMovies = await apiCall<Movie[]>("/api/movies");
                setMovies(receivedMovies);
            } catch {
                setError(true);
            }
        }

        loadMovies();
    }, []);

    return (
        <section className="mx-auto flex container flex-col gap-6 px-6 py-12">
            <title>À l'affiche · Popcorn</title>
            <meta name="description" content="Tous les films à l'affiche au Popcorn, cinéma indépendant à Lyon." />
            <h1 className="page-title">À l'affiche</h1>
            <AllMoviesContent movies={movies} error={error} />
        </section>
    );
}

type AllMoviesContentProps = {
    movies: Movie[] | null;
    error: boolean;
};

// ! AllMoviesContent : affiche l'erreur, le chargement, « aucun film » ou la grille
function AllMoviesContent({ movies, error }: AllMoviesContentProps) {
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
        <MovieGrid>
            {movies.map((movie) => (
                <MovieCard key={movie.id} movie={movie} headingLevel={2} />
            ))}
        </MovieGrid>
    );
}

export default AllMovies;
