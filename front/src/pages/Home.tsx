import { useEffect, useState } from "react";
import { apiCall } from "../api/client";
import Alert from "../components/ui/Alert";
import StatsBanner from "../components/ui/StatsBanner";
import MovieCard from "../components/movie/MovieCard";
import type { Movie, Room } from "../types";
import PageHero from "../components/layout/PageHero";
import MovieGrid from "../components/movie/MovieGrid";
import Section from "../components/layout/Section";
import ServicesBanner from "../components/home/ServicesBanner";
import { Link } from "react-router";

// ! Home : la page d'accueil
function Home() {
    // ? null : pas encore reçu
    const [movies, setMovies] = useState<Movie[] | null>(null);
    const [rooms, setRooms] = useState<Room[]>([]);
    const [error, setError] = useState(false);

    // ! useEffect : au montage, charge les films et les salles
    useEffect(() => {
        // ! loadHome : demande les films et les salles au serveur, en même temps
        async function loadHome() {
            try {
                const [receivedMovies, receivedRooms] = await Promise.all([
                    apiCall<Movie[]>("/api/movies"),
                    apiCall<Room[]>("/api/rooms"),
                ]);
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
            <section className="mx-auto container px-6 py-12">
                <Alert type="error">L'accueil n'a pas pu être chargé. Réessayez plus tard.</Alert>
            </section>
        );
    }

    if (movies === null) {
        return (
            <section className="mx-auto container px-6 py-12">
                <p>Chargement…</p>
            </section>
        );
    }

    // ? reduce additionne les places de toutes les salles, en partant de 0
    const seats: number = rooms.reduce((total, room) => total + room.capacity, 0);
    const stats = [
        { label: "Salles", value: rooms.length },
        { label: "Places au total", value: seats },
        { label: "Films à l'affiche", value: movies.length },
    ];

    return (
        <>
            <StatsBanner stats={stats} />
            <Section title="À l'affiche">
                <MovieGrid>
                    {movies.slice(0, 3).map((movie) => (
                        <MovieCard key={movie.id} movie={movie} />
                    ))}
                </MovieGrid>
                <Link to="/films" className="link">
                    Voir tous les films
                </Link>
            </Section>
            <ServicesBanner />
        </>
    );
}

export default Home;
