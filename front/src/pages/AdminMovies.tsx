import { useState, useEffect } from "react";
import type { Movie } from "../types";
import Alert from "../components/Alert";
import { apiCall, ApiError } from "../api/client";
import type { SubmitEvent } from "react";
import Field from "../components/Field";
import ConfirmDialog from "../components/ConfirmDialog";

type MovieForm = {
    title: string;
    synopsis: string;
    director: string;
    duration: string;
    releaseDate: string;
};

const emptyMovie: MovieForm = { title: "", synopsis: "", director: "", duration: "", releaseDate: "" };

// ! AdminMovies : l'espace du gérant pour les films (liste, ajout, modification, suppression, affiche)
function AdminMovies() {
    const [fields, setFields] = useState<MovieForm>(emptyMovie);
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [error, setError] = useState("");
    const [sending, setSending] = useState(false);
    const [editingId, setEditingId] = useState<number | null>(null);

    const [movies, setMovies] = useState<Movie[] | null>(null);

    const [loadError, setLoadError] = useState(false);

    const [reloadCount, setReloadCount] = useState(0);

    const [movieToDelete, setMovieToDelete] = useState<Movie | null>(null);

    const [posterFile, setPosterFile] = useState<File | null>(null);

    // ! useEffect : charge la liste des films, puis la recharge après chaque écriture (reloadCount)
    useEffect(() => {
        let ignore = false;

        // ! loadPageData : demande tous les films au serveur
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

    // ! handleSubmit : ajoute le film (POST) ou enregistre la modification (PUT)
    async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
        event.preventDefault();
        setSending(true);
        setError("");
        setErrors({});

        try {
            const body = JSON.stringify({
                title: fields.title,
                synopsis: fields.synopsis,
                director: fields.director,
                duration: Number(fields.duration),
                releaseDate: fields.releaseDate,
            });

            // ? Envoie le film ; le serveur la valide champ par champ.
            if (editingId === null) {
                await apiCall("/api/admin/movies", {
                    method: "POST",
                    body,
                });
            } else {
                await apiCall(`/api/admin/movies/${editingId}`, { method: "PUT", body });
            }

            setFields(emptyMovie);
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

    // ! startEditing : remplit le formulaire avec le film choisi et passe en modification
    function startEditing(movie: Movie) {
        setFields({
            title: movie.title,
            synopsis: movie.synopsis,
            director: movie.director,
            duration: String(movie.duration),
            releaseDate: movie.releaseDate,
        });
        setEditingId(movie.id);
        setErrors({});
        setError("");
        setPosterFile(null);
    }

    // ! cancelEditing : vide le formulaire et revient à l'ajout
    function cancelEditing() {
        setFields(emptyMovie);
        setEditingId(null);
        setErrors({});
        setError("");
        setPosterFile(null);
    }

    if (loadError) {
        return <Alert type="error">Les films n'ont pas pu être chargés. Réessayez plus tard.</Alert>;
    }
    if (movies === null) {
        return <p>Chargement…</p>;
    }

    // ! confirmDelete : supprime le film confirmé ; refus 409 s'il a encore des séances
    async function confirmDelete() {
        if (movieToDelete === null) {
            return;
        }
        setError("");
        try {
            await apiCall(`/api/admin/movies/${movieToDelete.id}`, { method: "DELETE" });
            if (editingId === movieToDelete.id) {
                cancelEditing();
            }
        } catch (caught) {
            if (caught instanceof ApiError && caught.status === 409) {
                setError(caught.message);
            } else {
                setError("La suppresion du film a échoué. Veuillez réessayer plus tard.");
            }
        } finally {
            setReloadCount(reloadCount + 1);
            setMovieToDelete(null);
        }
    }
    // ! uploadPoster : envoie l'affiche du film en cours de modification (FormData)
    async function uploadPoster() {
        if (editingId === null || posterFile === null) {
            return;
        }
        setSending(true);
        setError("");
        setErrors({});
        try {
            const formData = new FormData();
            formData.append("poster", posterFile);

            await apiCall(`/api/admin/movies/${editingId}/poster`, { method: "POST", body: formData });

            setPosterFile(null);
            setReloadCount(reloadCount + 1);
        } catch (caught) {
            if (caught instanceof ApiError && caught.status === 422) {
                setErrors(caught.errors);
            } else {
                setError("L'envoi de l'affiche a échoué. Veuillez réessayer plus tard.");
            }
        } finally {
            setSending(false);
        }
    }

    return (
        <section className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-12">
            <title>Gestion des films · Popcorn</title>
            <h1 className="page-title">Gestion des films</h1>
            <form className="flex flex-col gap-4" noValidate onSubmit={handleSubmit}>
                {error && <Alert type="error">{error}</Alert>}
                <h2 className="section-title">{editingId === null ? "Ajouter un film" : "Modifier le film"}</h2>
                {/* ? Titre : un champ texte ; id identique sur Field et input pour relier le label */}
                <Field id="title" label="Titre" error={errors.title}>
                    <input
                        type="text"
                        id="title"
                        className="input"
                        value={fields.title}
                        onChange={(event) => setFields({ ...fields, title: event.target.value })}
                    />
                </Field>
                {/* ? Réalisateur : même forme, seule la clé change */}
                <Field id="director" label="Réalisateur" error={errors.director}>
                    <input
                        type="text"
                        id="director"
                        className="input"
                        value={fields.director}
                        onChange={(event) => setFields({ ...fields, director: event.target.value })}
                    />
                </Field>
                {/* ? Durée : type="number" donne le clavier numérique, mais la valeur reste du texte (Number() à l'envoi) */}
                <Field id="duration" label="Durée (minutes)" error={errors.duration}>
                    <input
                        type="number"
                        id="duration"
                        className="input"
                        value={fields.duration}
                        onChange={(event) => setFields({ ...fields, duration: event.target.value })}
                    />
                </Field>
                {/* ? Sortie : type="date" affiche un calendrier et rend "AAAA-MM-JJ", le format attendu par le serveur */}
                <Field id="releaseDate" label="Date de sortie" error={errors.releaseDate}>
                    <input
                        type="date"
                        id="releaseDate"
                        className="input"
                        value={fields.releaseDate}
                        onChange={(event) => setFields({ ...fields, releaseDate: event.target.value })}
                    />
                </Field>
                {/* ? Synopsis : textarea pour un texte long ; elle se ferme seule, c'est value qui porte le texte */}
                <Field id="synopsis" label="Synopsis" error={errors.synopsis}>
                    <textarea
                        id="synopsis"
                        className="textarea"
                        rows={4}
                        value={fields.synopsis}
                        onChange={(event) => setFields({ ...fields, synopsis: event.target.value })}
                    />
                </Field>
                {editingId !== null && (
                    <>
                        <Field id="poster" label="Affiche" error={errors.poster}>
                            <input
                                type="file"
                                className="file-input"
                                id="poster"
                                accept="image/jpeg, image/png, image/webp"
                                onChange={(event) => setPosterFile(event.target.files?.[0] ?? null)}
                            />
                        </Field>
                        <button
                            type="button"
                            className="btn btn-secondary btn-sm"
                            onClick={uploadPoster}
                            disabled={sending || posterFile === null}
                        >
                            Envoyer l'affiche
                        </button>
                    </>
                )}
                <div className="flex gap-2">
                    {/* ? disabled pendant l'envoi : empêche d'enregistrer deux fois le même film */}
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
            <div className="overflow-x-auto">
                <table className="table">
                    <thead>
                        <tr>
                            <th>Affiche</th>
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
                                <td>
                                    {movie.poster ? (
                                        <img src={movie.poster} alt="" className="w-12 rounded" />
                                    ) : (
                                        <span className="badge badge-dash">Pas d'affiche</span>
                                    )}
                                </td>

                                <td>{movie.title}</td>
                                <td>{movie.director}</td>
                                <td>{movie.duration} min</td>
                                <td>{movie.releaseDate}</td>
                                <td className="flex gap-2">
                                    {/* ? Fonction fléchée : startEditing attend le clic au lieu de s'exécuter à l'affichage */}
                                    <button
                                        type="button"
                                        className="btn btn-ghost btn-sm"
                                        onClick={() => startEditing(movie)}
                                    >
                                        Modifier
                                    </button>
                                    <button
                                        type="button"
                                        className="btn btn-error btn-sm"
                                        onClick={() => setMovieToDelete(movie)}
                                    >
                                        Supprimer
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            <ConfirmDialog
                open={movieToDelete !== null}
                title="Supprimer le film ?"
                onConfirm={confirmDelete}
                onCancel={() => setMovieToDelete(null)}
            >
                {movieToDelete && movieToDelete.title}
            </ConfirmDialog>
        </section>
    );
}

export default AdminMovies;
