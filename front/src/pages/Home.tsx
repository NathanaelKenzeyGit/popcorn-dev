import StatsBanner from "../components/StatsBanner";
import ServicesBanner from "../components/ServicesBanner";
import MovieCard from "../components/MovieCard";
import Hero from "../components/Hero";
import { movies, rooms } from "../data";

function Home() {
    const seats = rooms.reduce((total, room) => total + room.capacity, 0);

    const stats = [
        { label: "Salles", value: rooms.length },
        { label: "Places au total", value: seats },
        { label: "Films à l'affiche", value: movies.length },
    ];

    return (
        <>
            <Hero
                title="Popcorn"
                text="Le cinéma indépendant du quartier : deux salles, des films choisis."
                link="/programmation"
                linkLabel="Voir la programmation"
            />

            <StatsBanner stats={stats} />

            <section className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-12">
                <h2 className="section-title">À l'affiche</h2>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {movies.map((movie) => (
                        <MovieCard key={movie.id} movie={movie} />
                    ))}
                </div>
            </section>

            <ServicesBanner />
        </>
    );
}
export default Home;
