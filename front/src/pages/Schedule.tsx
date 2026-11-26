import { Link } from "react-router";
import VersionBadge from "../components/VersionBadge";
import { screenings } from "../data";
import { formatScreening } from "../dates";

function Schedule() {
    const sortedScreenings = [...screenings].sort((a, b) => a.startsAt.localeCompare(b.startsAt));

    return (
        <section className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-12">
            <h1 className="page-title">Programmation</h1>
            <ul className="list">
                {sortedScreenings.map((screening) => (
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
        </section>
    );
}

export default Schedule;
