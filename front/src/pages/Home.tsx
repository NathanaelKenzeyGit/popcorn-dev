import { useEffect, useState } from "react";
import { apiCall } from "../api/client";
import Alert from "../components/Alert";
import StatsBanner from "../components/StatsBanner";
import ServicesBanner from "../components/ServicesBanner";
import MovieCard from "../components/MovieCard";
import type { Movie, Room } from "../types";
import PageHero from "../components/PageHero";
import MovieGrid from "../components/movie/MovieGrid";

// ! Home : la page d'accueil
function Home() {
    // ? null : pas encore reçu
    const [movies, setMovies] = useState<Movie[] | null>(null);
    const [rooms, setRooms] = useState<Room[]>([]);
    const [error, setError] = useState(false);

    // ! useEffect : au montage, charge les films et les salles
    useEffect(() => {
        // ! loadHome : demande les films puis les salles au serveur
        async function loadHome() {
            try {
                const receivedMovies = await apiCall<Movie[]>("/api/movies");
                const receivedRooms = await apiCall<Room[]>("/api/rooms");
                setMovies(receivedMovies);
                setRooms(receivedRooms);
            } catch {
                setError(true);
            }
        }

        loadHome();
    }, []);

    return (
        <>
            <title>Popcorn · Cinéma indépendant à Lyon</title>
            <meta name="description" content="Le cinéma indépendant du quartier : trois salles, des films choisis." />
            <PageHero
                title="Popcorn"
                text="Le cinéma indépendant du quartier : trois salles, des films choisis."
                link="/programmation"
                linkLabel="Voir la programmation"
                video="/popcorn.webm"
                image="/popcorn-affiche.png"
                accent
            />
            <HomeContent movies={movies} rooms={rooms} error={error} />
            <ServicesBanner />
        </>
    );
}

type HomeContentProps = {
    movies: Movie[] | null;
    rooms: Room[];
    error: boolean;
};

// ! HomeContent : le contenu de l'accueil selon l'état (erreur, chargement ou données)
function HomeContent({ movies, rooms, error }: HomeContentProps) {
    if (error) {
        return (
            <section className="mx-auto max-w-6xl px-6 py-12">
                <Alert type="error">L'accueil n'a pas pu être chargé. Réessayez plus tard.</Alert>
            </section>
        );
    }

    if (movies === null) {
        return (
            <section className="mx-auto max-w-6xl px-6 py-12">
                <p>Chargement…</p>
            </section>
        );
    }

    // ? reduce additionne les places de toutes les salles, en partant de 0
    const seats = rooms.reduce((total, room) => total + room.capacity, 0);
    const stats = [
        { label: "Salles", value: rooms.length },
        { label: "Places au total", value: seats },
        { label: "Films à l'affiche", value: movies.length },
    ];

    return (
        <>
            <StatsBanner stats={stats} />

            <section className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-12">
                <h2 className="section-title">À l'affiche</h2>
                <MovieGrid>
                    {movies.map((movie) => (
                        <MovieCard movie={movie} key={movie.id} />
                    ))}
                </MovieGrid>
            </section>
        </>
    );
}

export default Home;
