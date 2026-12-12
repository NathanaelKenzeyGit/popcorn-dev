import { useEffect, useState } from "react";
import { apiCall } from "../../api/client";
import Alert from "../../components/ui/Alert";
import MovieCard from "../../components/movie/MovieCard";
import MovieGrid from "../../components/movie/MovieGrid";
import type { Movie } from "../../types";
import { Link } from "react-router";

// ! MyWishes : la page « Mes envies », les films que le membre connecté a mis de côté
// ? Protégée par ProtectedRoute dans App.tsx : on n'arrive ici que connecté
function MyWishes() {
    // ? null : pas encore reçu ; [] : reçu, mais aucune envie
    const [wishedMovies, setWishedMovies] = useState<Movie[] | null>(null);
    const [error, setError] = useState(false);

    // ! useEffect : au montage, charge les envies du membre
    useEffect(() => {
        // ! loadWishes : demande les envies au serveur
        // ? Déclarée dans l'effet : un effet ne peut pas être async (il renverrait une promesse)
        async function loadWishes() {
            try {
                // ? Pas d'id dans l'adresse : le serveur lit le membre dans la session, et trie du plus récent au plus ancien
                const receivedWishes = await apiCall<Movie[]>("/api/wishes");
                setWishedMovies(receivedWishes);
            } catch {
                setError(true);
            }
        }

        loadWishes();
    }, []);

    return (
        <section className="mx-auto container flex flex-col gap-6 px-6 py-12">
            {/* ? Pas de meta description : page privée, rien à présenter aux moteurs de recherche */}
            <title>Mes envies · Popcorn</title>
            <h1 className="page-title">Mes envies</h1>
            <WishesContent wishedMovies={wishedMovies} error={error} />
        </section>
    );
}

type WishesContentProps = {
    wishedMovies: Movie[] | null;
    error: boolean;
};

// ! WishesContent : affiche l'erreur, le chargement, « aucune envie » ou la grille
// ? L'erreur d'abord : en cas d'échec, wishedMovies reste à null et on verrait « Chargement » sans fin
function WishesContent({ wishedMovies, error }: WishesContentProps) {
    if (error) {
        return <Alert type="error">Vos envies n'ont pas pu être chargées. Veuillez réessayer plus tard.</Alert>;
    }
    if (wishedMovies === null) {
        return <p>Chargement de vos envies…</p>;
    }
    // ? Ici TypeScript sait que wishedMovies n'est plus null : les return du dessus l'ont écarté
    if (wishedMovies.length === 0) {
        return (
            <div className="flex flex-col items-start gap-4">
                <p>Vous n'avez encore aucune envie.</p>
                <Link to="/films" className="btn btn-primary">
                    À l'affiche
                </Link>
            </div>
        );
    }
    return (
        <MovieGrid>
            {/* ? h2 : la grille est juste sous le h1 de la page */}
            {wishedMovies.map((movie) => (
                <MovieCard key={movie.id} headingLevel={2} movie={movie} />
            ))}
        </MovieGrid>
    );
}

export default MyWishes;
