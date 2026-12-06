import { useEffect, useState } from "react";
import { Link } from "react-router";
import { apiCall } from "../api/client";
import Alert from "../components/Alert";
import VersionBadge from "../components/VersionBadge";
import { formatScreening } from "../dates";
import type { Screening } from "../types";

// ! Schedule : la page « Programmation », les séances de la semaine
function Schedule() {
    return (
        <section className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-12">
            <title>Programmation · Popcorn</title>
            <meta name="description" content="Les séances de la semaine au Popcorn, cinéma indépendant à Lyon." />
            <h1 className="page-title">Programmation</h1>
            <ScreeningList />
        </section>
    );
}

// ! ScreeningList : la liste des séances de la semaine
function ScreeningList() {
    // ? null : pas encore reçu ; [] : reçu, et il n'y a rien
    const [screenings, setScreenings] = useState<Screening[] | null>(null);
    const [error, setError] = useState(false);

    // ! useEffect : charge les séances à l'arrivée
    useEffect(() => {
        let ignore = false;

        // ! loadScreenings : demande les séances au serveur
        async function loadScreenings() {
            try {
                const received = await apiCall<Screening[]>("/api/screenings");
                if (!ignore) setScreenings(received);
            } catch {
                if (!ignore) setError(true);
            }
        }

        loadScreenings();
        // ? Nettoyage : une réponse arrivée trop tard ne remplace plus rien
        return () => {
            ignore = true;
        };
    }, []);

    if (error) {
        return <Alert type="error">La programmation n'a pas pu être chargée. Réessayez plus tard.</Alert>;
    }
    if (screenings === null) {
        return <p>Chargement de la programmation…</p>;
    }
    if (screenings.length === 0) {
        return <p>Aucune séance cette semaine.</p>;
    }
    return (
        <ul className="list">
            {screenings.map((screening) => (
                <li key={screening.id} className="list-row items-center">
                    <div className="list-col-grow">
                        <Link to={`/films/${screening.movie.id}`} className="link link-hover font-semibold">
                            {screening.movie.title}
                        </Link>
                        <p className="text-base-content/70">
                            <time dateTime={screening.startsAt}>
                                {formatScreening.format(new Date(screening.startsAt))}
                            </time>
                            , salle {screening.room.name}
                        </p>
                    </div>
                    <VersionBadge version={screening.version} />
                </li>
            ))}
        </ul>
    );
}

export default Schedule;
