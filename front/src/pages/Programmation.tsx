import { Link } from "react-router";
import PastilleVersion from "../components/PastilleVersion";
import { seances } from "../donnees";
import { formatSeance } from "../dates";
import TitreOnglet from "../components/TitreOnglet";
import BandeauServices from "../components/BandeauServices";

function Programmation() {
    const seancesTriees = [...seances].sort((a, b) => a.dateHeureDebut.localeCompare(b.dateHeureDebut));

    return (
        <>
            <section className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-12">
                <TitreOnglet titre="Programmation" />
                <h1 className="titre-page">Programmation</h1>
                <ul className="list">
                    {seancesTriees.map((seance) => (
                        <li key={seance.id} className="list-row items-center">
                            <div className="list-col-grow">
                                <Link to={`/films/${seance.film.id}`} className="link link-hover font-semibold">
                                    {seance.film.titre}
                                </Link>
                                <p className="text-base-content/70">
                                    <time dateTime={seance.dateHeureDebut}>
                                        {formatSeance.format(new Date(seance.dateHeureDebut))}
                                    </time>
                                    , salle {seance.salle.nom}
                                </p>
                            </div>
                            <PastilleVersion version={seance.version} />
                        </li>
                    ))}
                </ul>
            </section>
            <BandeauServices />
        </>
    );
}

export default Programmation;
