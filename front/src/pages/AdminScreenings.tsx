import { useEffect, useState } from "react";
import { apiCall, ApiError } from "../api/client";
import Alert from "../components/Alert";
import type { Movie, Room, Screening } from "../types";
import VersionBadge from "../components/VersionBadge";
import { formatScreening } from "../dates";
import Field from "../components/Field";
import type { SubmitEvent } from "react";
import ConfirmDialog from "../components/ConfirmDialog";

type ScreeningForm = {
    movieId: string;
    roomId: string;
    startsAt: string;
    version: string;
};

const emptyScreening: ScreeningForm = { movieId: "", roomId: "", startsAt: "", version: "VF" };

// ! AdminScreenings : l'espace du gérant pour les séances (liste, ajout, modification, suppression)
function AdminScreenings() {
    // ? null : pas encore reçu ; sert à afficher « Chargement… »
    const [screenings, setScreenings] = useState<Screening[] | null>(null);
    // ? [] au départ : les listes déroulantes restent vides en attendant
    const [movies, setMovies] = useState<Movie[]>([]);
    const [rooms, setRooms] = useState<Room[]>([]);
    const [loadError, setLoadError] = useState(false);
    // ? Augmenté après chaque écriture : relance le useEffect, qui relit les listes
    const [reloadCount, setReloadCount] = useState(0);

    // ? Ce que le gérant tape dans le formulaire ; part de la valeur vide
    const [fields, setFields] = useState<ScreeningForm>(emptyScreening);
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [error, setError] = useState("");
    const [sending, setSending] = useState(false);
    const [editingId, setEditingId] = useState<number | null>(null);
    const [screeningToDelete, setScreeningToDelete] = useState<Screening | null>(null);
    // ! useEffect : charge séances, films et salles, puis les recharge après chaque écriture (reloadCount)
    useEffect(() => {
        let ignore = false;

        // ! loadPageData : demande les séances, les films et les salles au serveur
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

    // ! handleSubmit : ajoute la séance (POST) ou enregistre la modification ; le serveur refuse un chevauchement
    async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
        event.preventDefault();
        setSending(true);
        setError("");
        setErrors({});

        try {
            const body = JSON.stringify({
                movieId: Number(fields.movieId),
                roomId: Number(fields.roomId),
                startsAt: fields.startsAt,
                version: fields.version,
            });

            // ? Envoie la nouvelle séance ; le serveur la valide (champs, chevauchement).
            if (editingId === null) {
                await apiCall("/api/admin/screenings", {
                    method: "POST",
                    body,
                });
            } else {
                await apiCall(`/api/admin/screenings/${editingId}`, { method: "PUT", body });
            }

            setFields(emptyScreening);
            setEditingId(null);
            setReloadCount(reloadCount + 1);
        } catch (caught) {
            // ? 422 : un message par champ fautif ; le reste : une panne
            if (caught instanceof ApiError && caught.status === 422) {
                setErrors(caught.errors);
            } else {
                setError("L'enregistrement a échoué. Réessayez plus tard.");
            }
        } finally {
            setSending(false);
        }
    }

    // ! startEditing : remplit le formulaire avec la séance choisie et passe en modification
    function startEditing(screening: Screening) {
        setFields({
            movieId: String(screening.movie.id),
            roomId: String(screening.room.id),
            startsAt: screening.startsAt.slice(0, 16),
            version: screening.version,
        });
        setEditingId(screening.id);
        setErrors({});
        setError("");
    }

    // ! cancelEditing : vide le formulaire et revient à l'ajout
    function cancelEditing() {
        setFields(emptyScreening);
        setEditingId(null);
        setErrors({});
        setError("");
    }
    // ! confirmDelete : supprime la séance confirmée, puis recharge la liste
    async function confirmDelete() {
        if (screeningToDelete === null) {
            return;
        }
        try {
            await apiCall(`/api/admin/screenings/${screeningToDelete.id}`, { method: "DELETE" });
            if (editingId === screeningToDelete.id) {
                cancelEditing();
            }
        } catch {
            setError("La suppression a échoué. Réessayez plus tard.");
        } finally {
            setReloadCount(reloadCount + 1);
            setScreeningToDelete(null);
        }
    }

    return (
        <section className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-12">
            <title>Gestion des séances · Popcorn</title>
            <title></title>
            <h1 className="page-title">Gestion des séances</h1>
            <form className="flex flex-col gap-4" noValidate onSubmit={handleSubmit}>
                {error && <Alert type="error">{error}</Alert>}
                <h2 className="section-title">{editingId === null ? "Ajouter une séance" : "Modifier la séance"}</h2>
                <Field id="movie" label="Film" error={errors.movie}>
                    <select
                        className="select"
                        id="movie"
                        value={fields.movieId}
                        onChange={(event) => setFields({ ...fields, movieId: event.target.value })}
                    >
                        <option value="">Choisir un film</option>
                        {movies.map((movie) => (
                            <option key={movie.id} value={movie.id}>
                                {movie.title}
                            </option>
                        ))}
                    </select>
                </Field>
                <Field id="room" label="Salle" error={errors.room}>
                    <select
                        className="select"
                        id="room"
                        value={fields.roomId}
                        onChange={(event) => setFields({ ...fields, roomId: event.target.value })}
                    >
                        <option value="">Choisir une salle</option>
                        {rooms.map((room) => (
                            <option key={room.id} value={room.id}>
                                {room.name}
                            </option>
                        ))}
                    </select>
                </Field>
                <Field id="startsAt" label="Début" error={errors.startsAt}>
                    <input
                        type="datetime-local"
                        id="startsAt"
                        className="input"
                        value={fields.startsAt}
                        onChange={(event) => setFields({ ...fields, startsAt: event.target.value })}
                    />
                </Field>
                <Field id="version" label="Version" error={errors.version}>
                    <select
                        className="select"
                        id="version"
                        value={fields.version}
                        onChange={(event) => setFields({ ...fields, version: event.target.value })}
                    >
                        <option value="VF">VF</option>
                        <option value="VOSTFR">VOSTFR</option>
                    </select>
                </Field>
                {/* ? Les deux boutons côte à côte */}
                <div className="flex gap-2">
                    <button type="submit" className="btn btn-primary" disabled={sending}>
                        {sending ? "Enregistrement…" : "Enregistrer"}
                    </button>
                    {/* ? && : « Annuler » n'existe qu'en mode Modification */}
                    {/* ? type="button" : sinon le clic soumettrait le formulaire et enregistrerait */}
                    {editingId !== null && (
                        <button type="button" className="btn btn-ghost" onClick={cancelEditing}>
                            Annuler
                        </button>
                    )}
                </div>
            </form>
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
                                        <button
                                            type="button"
                                            className="btn btn-ghost btn-sm"
                                            onClick={() => startEditing(screening)}
                                        >
                                            Modifier
                                        </button>
                                        <button
                                            type="button"
                                            className="btn btn-ghost btn-sm"
                                            onClick={() => setScreeningToDelete(screening)}
                                        >
                                            Supprimer
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
            <ConfirmDialog
                open={screeningToDelete !== null}
                title="Supprimer la séance ?"
                onConfirm={confirmDelete}
                onCancel={() => setScreeningToDelete(null)}
            >
                {screeningToDelete && (
                    <>
                        {screeningToDelete.movie.title}, {formatScreening.format(new Date(screeningToDelete.startsAt))}
                    </>
                )}
            </ConfirmDialog>
        </section>
    );
}

export default AdminScreenings;
