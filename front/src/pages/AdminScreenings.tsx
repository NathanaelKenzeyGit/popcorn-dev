import { useEffect, useState } from "react";
import { apiCall } from "../api/client";
import Alert from "../components/Alert";
import type { Movie, Room, Screening } from "../types";
import VersionBadge from "../components/VersionBadge";
import { formatScreening } from "../dates";

function AdminScreenings() {
    // ? null : pas encore reçu ; sert à afficher « Chargement… »
    const [screenings, setScreenings] = useState<Screening[] | null>(null);
    // ? [] au départ : les listes déroulantes restent vides en attendant
    const [movies, setMovies] = useState<Movie[]>([]);
    const [rooms, setRooms] = useState<Room[]>([]);
    const [loadError, setLoadError] = useState(false);
    // ? Augmenté après chaque écriture : relance le useEffect, qui relit les listes
    const [reloadCount, setReloadCount] = useState(0);

    useEffect(() => {
        let ignore = false;

        async function loadPageData() {
            try {
                // ? Les séances de la semaine, tous les films (même sans séance), les salles
                const receivedScreenings = await apiCall<Screening[]>("/api/screenings");
                const receivedMovies = await apiCall<Movie[]>("/api/admin/movies");
                const receivedRooms = await apiCall<Room[]>("/api/rooms");
                // ? Trois instructions sous le même if : des accolades
                if (!ignore) {
                    setScreenings(receivedScreenings);
                    setMovies(receivedMovies);
                    setRooms(receivedRooms);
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
        return <Alert type="error">Les séances n'ont pas pu être chargées. Réessayez plus tard.</Alert>;
    }
    if (screenings === null) {
        return <p>Chargement…</p>;
    }
    return (
        <section className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-12">
            <h1 className="page-title">Gestion des séances</h1>
            {screenings.length === 0 ? (
                <p>Aucune séance cette semaine.</p>
            ) : (
                <div className="overflow-x-auto">
                    <table className="table">
                        <thead>
                            <tr>
                                <th>Film</th>
                                <th>Salle</th>
                                <th>Date</th>
                                <th>Version</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {screenings.map((screening) => (
                                <tr key={screening.id}>
                                    <td>{screening.movie.title}</td>
                                    <td>{screening.room.name}</td>
                                    <td>
                                        <time dateTime={screening.startsAt}>
                                            {formatScreening.format(new Date(screening.startsAt))}
                                        </time>
                                    </td>
                                    <td>
                                        <VersionBadge version={screening.version} />
                                    </td>
                                    <td className="flex gap-2">
                                        <button type="button" className="btn btn-ghost btn-sm">
                                            Modifier
                                        </button>
                                        <button type="button" className="btn btn-ghost btn-sm">
                                            Supprimer
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </section>
    );
}

export default AdminScreenings;
