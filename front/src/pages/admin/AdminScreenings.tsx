import { useEffect, useState } from "react";
import { apiCall, ApiError } from "../../api/client";
import Alert from "../../components/ui/Alert";
import type { Movie, Room, Screening } from "../../types";
import VersionBadge from "../../components/movie/VersionBadge";
import { formatScreening } from "../../dates";
import Field from "../../components/ui/Field";
import type { ChangeEvent, SubmitEvent } from "react";
import ScreeningTime from "../../components/movie/ScreeningTime";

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
    // ? Augmenté après chaque écriture : relance le useEffect, qui relit les listes
    const [reloadCount, setReloadCount] = useState(0);

    // ? Ce que le gérant tape dans le formulaire ; part de la valeur vide
    const [fields, setFields] = useState<ScreeningForm>(emptyScreening);
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [error, setError] = useState("");
    const [sending, setSending] = useState(false);
    const [editingId, setEditingId] = useState<number | null>(null);
    // ! useEffect : charge séances, films et salles, puis les recharge après chaque écriture (reloadCount)
    useEffect(() => {
        // ! loadPageData : demande les séances, les films et les salles au serveur
        async function loadPageData() {
            try {
                // ? Les séances de la semaine, tous les films (même sans séance), les salles : les 3 demandes partent en même temps
                const [receivedScreenings, receivedMovies, receivedRooms] = await Promise.all([
                    apiCall<Screening[]>("/api/screenings"),
                    apiCall<Movie[]>("/api/admin/movies"),
                    apiCall<Room[]>("/api/rooms"),
                ]);
                setScreenings(receivedScreenings);
                setMovies(receivedMovies);
                setRooms(receivedRooms);
            } catch {
                // ? Liste vide et message au-dessus du formulaire
                setScreenings([]);
                setError("Les séances n'ont pas pu être chargées. Réessayez plus tard.");
            }
        }

        loadPageData();
        // ? Tableau de dépendances : au premier affichage, puis à chaque changement de reloadCount
    }, [reloadCount]);

    if (screenings === null) {
        return <p>Chargement…</p>;
    }

    // ! handleChange : recopie la saisie d'un champ dans fields, à la clé donnée par son name
    // ? Le name suit la clé de fields (movieId, roomId) ; l'id reste movie et room pour relier les erreurs du serveur
    function handleChange(event: ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
        setFields({ ...fields, [event.target.name]: event.target.value });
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

            resetForm();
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

    // ! resetForm : vide le formulaire et revient à l'ajout
    function resetForm() {
        setFields(emptyScreening);
        setEditingId(null);
        setErrors({});
        setError("");
    }
    // ! deleteScreening : demande confirmation au navigateur, supprime la séance, puis recharge la liste
    async function deleteScreening(screening: Screening) {
        // ? window.confirm bloque la page et renvoie true (OK) ou false (Annuler)
        // ? Le formateur directement, pas ScreeningTime : window.confirm n'affiche que du texte, pas un composant
        const when = formatScreening.format(new Date(screening.startsAt));
        if (!window.confirm(`Supprimer la séance « ${screening.movie.title} », ${when} ?`)) {
            return;
        }
        try {
            await apiCall(`/api/admin/screenings/${screening.id}`, { method: "DELETE" });
            if (editingId === screening.id) {
                resetForm();
            }
        } catch {
            setError("La suppression a échoué. Réessayez plus tard.");
        } finally {
            setReloadCount(reloadCount + 1);
        }
    }

    return (
        <section className="mx-auto flex container flex-col gap-6 px-6 py-12">
            <title>Gestion des séances · Popcorn</title>
            <h1 className="page-title">Gestion des séances</h1>
            <form className="flex flex-col gap-4" noValidate onSubmit={handleSubmit}>
                {error && <Alert type="error">{error}</Alert>}
                <h2 className="section-title">{editingId === null ? "Ajouter une séance" : "Modifier la séance"}</h2>
                <Field id="movie" label="Film" error={errors.movie}>
                    <select className="select" id="movie" name="movieId" value={fields.movieId} onChange={handleChange}>
                        <option value="">Choisir un film</option>
                        {movies.map((movie) => (
                            <option key={movie.id} value={movie.id}>
                                {movie.title}
                            </option>
                        ))}
                    </select>
                </Field>
                <Field id="room" label="Salle" error={errors.room}>
                    <select className="select" id="room" name="roomId" value={fields.roomId} onChange={handleChange}>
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
                        name="startsAt"
                        value={fields.startsAt}
                        onChange={handleChange}
                    />
                </Field>
                <Field id="version" label="Version" error={errors.version}>
                    <select
                        className="select"
                        id="version"
                        name="version"
                        value={fields.version}
                        onChange={handleChange}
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
                        <button type="button" className="btn btn-ghost" onClick={resetForm}>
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
                                        <ScreeningTime startsAt={screening.startsAt} />
                                    </td>
                                    <td>
                                        <VersionBadge version={screening.version} />
                                    </td>
                                    <td className="flex gap-2">
                                        <button
                                            type="button"
                                            className="btn btn-ghost"
                                            onClick={() => startEditing(screening)}
                                        >
                                            Modifier
                                        </button>
                                        <button
                                            type="button"
                                            className="btn btn-ghost"
                                            onClick={() => deleteScreening(screening)}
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
        </section>
    );
}

export default AdminScreenings;
