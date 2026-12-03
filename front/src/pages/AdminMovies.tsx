import { useState, useEffect } from "react";
import type { Movie } from "../types";
import Alert from "../components/Alert";
import { apiCall } from "../api/client";

function AdminMovies() {
    const [movies, setMovies] = useState<Movie[] | null>(null);

    const [loadError, setLoadError] = useState(false);

    const [reloadCount, setReloadCount] = useState(0);

    useEffect(() => {
        let ignore = false;

        async function loadPageData() {
            try {
                const receivedMovies = await apiCall<Movie[]>("/api/admin/movies");
                if (!ignore) {
                    setMovies(receivedMovies);
                }
            } catch {
                if (!ignore) setLoadError(true);
            }
        }

        loadPageData();
        // ? Nettoyage : une réponse arrivée trop tard ne remplace plus rien
        return () => {
            ignore = true;
        };
        // ? Tableau de dépendances : au premier affichage, puis à chaque changement de reloadCount
    }, [reloadCount]);

    if (loadError) {
        return <Alert type="error">Les films n'ont pas pu être chargés. Réessayez plus tard.</Alert>;
    }
    if (movies === null) {
        return <p>Chargement…</p>;
    }
    return (
        <section className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-12">
            <h1 className="page-title">Gestion des films</h1>
            <div className="overflow-x-auto">
                <table className="table">
                    <thead>
                        <tr>
                            <th>Titre</th>
                            <th>Réalisateur</th>
                            <th>Durée</th>
                            <th>Sortie</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {movies.map((movie) => (
                            <tr key={movie.id}>
                                <td>{movie.title}</td>
                                <td>{movie.director}</td>
                                <td>{movie.duration} min</td>
                                <td>{movie.releaseDate}</td>
                                <td></td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </section>
    );
}

export default AdminMovies;
