import MovieCard from "../components/MovieCard";
import { movies } from "../data";

function AllMovies() {
    const sortedMovies = [...movies].sort((a, b) => a.title.localeCompare(b.title, "fr"));

    return (
        <section className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-12">
            <h1 className="page-title">Tous les films</h1>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                {sortedMovies.map((movie) => (
                    <MovieCard key={movie.id} movie={movie} />
                ))}
            </div>
        </section>
    );
}

export default AllMovies;
