import PageHero from "../components/PageHero";
import ImageText from "../components/ImageText";
import StatsBanner from "../components/StatsBanner";
import { useEffect, useState } from "react";
import { apiCall } from "../api/client";
import type { Room } from "../types";
import Alert from "../components/Alert";

// ! About : la page « À propos » (histoire du cinéma, ses salles lues dans l'API)
function About() {
    const [rooms, setRooms] = useState<Room[]>([]);
    const [error, setError] = useState(false);

    // ! useEffect : au montage, charge les salles
    useEffect(() => {
        let ignore = false;

        // ! loadAbout : demande les salles au serveur
        async function loadAbout() {
            try {
                const receivedRooms = await apiCall<Room[]>("/api/rooms");
                if (ignore) return;
                setRooms(receivedRooms);
            } catch {
                if (!ignore) setError(true);
            }
        }

        loadAbout();
        // ? Nettoyage : une réponse arrivée trop tard ne remplace plus rien
        return () => {
            ignore = true;
        };
    }, []);
    // ? reduce additionne les places de toutes les salles, en partant de 0
    const seats = rooms.reduce((total, room) => total + room.capacity, 0);

    const stats = [
        {
            label: "Salles",
            value: rooms.length,
        },
        {
            label: "Places",
            value: seats,
        },
        {
            label: "Ouvert depuis",
            value: 1987,
        },
    ];
    return (
        <>
            <title>À propos · Popcorn</title>
            <meta
                name="description"
                content="Deux salles, un comptoir et des films choisis un par un. Voici qui nous sommes et ce qui se prépare."
            />

            <PageHero
                title={"Le Popcorn, \ncinéma indépendant à Lyon."}
                text="Deux salles, un comptoir et des films choisis un par un. Voici qui nous sommes et ce qui se prépare."
                link="/programmation"
                linkLabel="Voir la programmation"
                video="/projecteur.webm"
            ></PageHero>
            {error ? (
                <Alert type="error">Les chiffres du cinéma n'ont pas pu être chargés.</Alert>
            ) : (
                <StatsBanner stats={stats} />
            )}

            <ImageText
                title="Un cinéma de quartier"
                text="Le Popcorn a ouvert ses portes en 1987, au 12 rue des Lanternes, à Lyon. Depuis 2009, Jean-Marc Ollier le fait vivre avec une petite équipe."
                textSecondary="Nous programmons des films récents, des films d'auteur et des classiques qui méritent de revenir sur grand écran. Selon les séances, vous les voyez en VF ou en VOSTFR. Et si vous hésitez, demandez-nous conseil."
                image="/cinema-old-school.webp"
                imageAlt="Façade d'un vieux cinéma de quartier en noir et blanc, avec son enseigne verticale"
            />
            <ImageText
                reversed={true}
                title="Ce que le canapé n'offre pas"
                text="Dans la salle Truffaut, l'écran remplit votre regard et le son vous entoure. Pas de notification, pas de pause. Pendant deux heures, le film a toute votre attention."
                textSecondary="On rit ensemble, on sursaute ensemble. Puis le film continue dans le hall et sur le trottoir de la rue des Lanternes. C'est souvent là qu'on comprend ce qu'on vient de voir."
                image="/salle-truffaut.webp"
                imageAlt="Salle de cinéma vide aux rangées de fauteuils rouges, vue vers la cabine de projection"
            />
            <ImageText
                title="Une nuit avec monsieur Hulot"
                text="Le vendredi 22 janvier 2027 à 20 h, la salle Tati rend hommage à celui dont elle porte le nom. Trois films s'enchaînent : Jour de fête, Les Vacances de monsieur Hulot et Mon oncle."
                textSecondary="Entre deux films, une pause pour vous dégourdir les jambes et repasser au comptoir. La salle compte 60 places. Venez tôt."
                image="/projecteur.webp"
                imageAlt="Projectionniste devant un projecteur ancien à bobines dorées"
            />
        </>
    );
}

export default About;
