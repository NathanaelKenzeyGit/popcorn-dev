import { useEffect, useState } from "react";
import { Link } from "react-router";
import { apiCall } from "../api/client";
import Alert from "../components/Alert";
import type { Rate, Room } from "../types";

const formatPrice = new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR" });

const sections = [
    { id: "venir", title: "Venir" },
    { id: "tarifs", title: "Horaires et tarifs" },
    { id: "accessibilite", title: "Accessibilité" },
    { id: "restauration", title: "Restauration" },
    { id: "salles", title: "Les salles" },
];

// ! PracticalInfo : la page « Infos pratiques » (tarifs, salles, accès)
function PracticalInfo() {
    // ? Tableaux vides au départ : les listes se remplissent quand l'API répond
    const [rates, setRates] = useState<Rate[]>([]);
    const [rooms, setRooms] = useState<Room[]>([]);
    const [error, setError] = useState(false);

    // ! useEffect : au montage, charge les tarifs et les salles
    useEffect(() => {
        let ignore = false;

        // ! loadInfo : demande les tarifs puis les salles au serveur
        async function loadInfo() {
            try {
                const receivedRates = await apiCall<Rate[]>("/api/rates");
                const receivedRooms = await apiCall<Room[]>("/api/rooms");
                if (ignore) return;
                setRates(receivedRates);
                setRooms(receivedRooms);
            } catch {
                if (!ignore) setError(true);
            }
        }

        loadInfo();
        // ? Nettoyage : une réponse arrivée trop tard ne remplace plus rien
        return () => {
            ignore = true;
        };
    }, []);

    return (
        <div className="mx-auto flex max-w-2xl flex-col gap-12 px-6 py-12">
            
            <title>Infos pratiques · Popcorn</title>
            <meta name="description" content="Adresse, accès et tarifs du Popcorn, 12 rue des Lanternes à Lyon." />
            <h1 className="page-title">Infos pratiques</h1>
            {error && (
                <Alert type="error">Les tarifs et les salles n'ont pas pu être chargés. Réessayez plus tard.</Alert>
            )}

            <nav aria-label="Dans cette page">
                <ul className="flex flex-wrap gap-x-6 gap-y-2">
                    {sections.map((section) => (
                        <li key={section.id}>
                            <a href={`#${section.id}`} className="link">
                                {section.title}
                            </a>
                        </li>
                    ))}
                </ul>
            </nav>

            <section id="venir" className="flex flex-col gap-4">
                <h2 className="section-title">Venir</h2>
                <address className="not-italic">
                    12 rue des Lanternes
                    <br />
                    69004 Lyon
                </address>
                <p className="max-w-prose">
                    Prenez le métro C jusqu'à Croix-Rousse, puis comptez cinq minutes à pied. Des arceaux à vélos vous
                    attendent devant l'entrée ; il n'y a pas de parking.
                </p>
            </section>

            <section id="tarifs" className="flex flex-col gap-4">
                <h2 className="section-title">Horaires et tarifs</h2>
                <ul>
                    <li>Du lundi au vendredi : 10 h à 23 h</li>
                    <li>Samedi et dimanche : 10 h à 23 h 30</li>
                </ul>
                <ul className="list max-w-xl">
                    {rates.map((rate) => (
                        <li key={rate.id} className="list-row items-center">
                            <div className="list-col-grow">
                                <p className="font-semibold">{rate.label}</p>
                                {rate.conditions && <p className="text-base-content/70">{rate.conditions}</p>}
                            </div>
                            <p>{formatPrice.format(Number(rate.price))}</p>
                        </li>
                    ))}
                </ul>
                <p className="max-w-prose">
                    Les places se règlent à la caisse, sur place. Il n'est pas possible de réserver en ligne.
                </p>
            </section>

            <section id="accessibilite" className="flex flex-col gap-4">
                <h2 className="section-title">Accessibilité</h2>
                <p className="max-w-prose">
                    L'entrée et les deux salles sont de plain-pied, avec des emplacements pour fauteuils roulants dans
                    chaque salle. La salle Truffaut est équipée d'une boucle magnétique, et les toilettes sont adaptées.
                </p>
                <p className="max-w-prose">
                    Une question avant de venir ?{" "}
                    <Link to="/contact" className="link">
                        Écrivez-nous
                    </Link>
                    .
                </p>
            </section>

            <section id="restauration" className="flex flex-col gap-4">
                <h2 className="section-title">Restauration</h2>
                <p className="max-w-prose">
                    Le comptoir du hall sert pop-corn, boissons et glaces, 30 minutes avant chaque séance. Vous pouvez
                    emporter boissons et pop-corn en salle.
                </p>
            </section>

            <section id="salles" className="flex flex-col gap-4">
                <h2 className="section-title">Les salles</h2>
                <ul className="list max-w-xl">
                    {rooms.map((room) => (
                        <li key={room.id} className="list-row items-center">
                            <p className="list-col-grow font-semibold">Salle {room.name}</p>
                            <p>{room.capacity} places</p>
                        </li>
                    ))}
                </ul>
            </section>
        </div>
    );
}

export default PracticalInfo;
