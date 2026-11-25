import { Link } from "react-router";
import { salles, tarifs } from "../donnees";
import TitreOnglet from "../components/TitreOnglet";

const formatPrix = new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR" });

const rubriques = [
    { id: "venir", titre: "Venir" },
    { id: "tarifs", titre: "Horaires et tarifs" },
    { id: "accessibilite", titre: "Accessibilité" },
    { id: "restauration", titre: "Restauration" },
    { id: "salles", titre: "Les salles" },
];

function InfosPratiques() {
    return (
        <div className="mx-auto flex max-w-2xl flex-col gap-12 px-6 py-12">
            <TitreOnglet titre="Infos pratiques" />
            <h1 className="titre-page">Infos pratiques</h1>

            <nav aria-label="Dans cette page">
                <ul className="flex flex-wrap gap-x-6 gap-y-2">
                    {rubriques.map((rubrique) => (
                        <li key={rubrique.id}>
                            <a href={`#${rubrique.id}`} className="link">
                                {rubrique.titre}
                            </a>
                        </li>
                    ))}
                </ul>
            </nav>

            <section id="venir" className="flex flex-col gap-4">
                <h2 className="titre-section">Venir</h2>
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
                <h2 className="titre-section">Horaires et tarifs</h2>
                <ul>
                    <li>Du lundi au vendredi : 10 h à 23 h</li>
                    <li>Samedi et dimanche : 10 h à 23 h 30</li>
                </ul>
                <ul className="list max-w-xl">
                    {tarifs.map((tarif) => (
                        <li key={tarif.id} className="list-row items-center">
                            <div className="list-col-grow">
                                <p className="font-semibold">{tarif.libelle}</p>
                                {tarif.conditions && <p className="text-base-content/70">{tarif.conditions}</p>}
                            </div>
                            <p>{formatPrix.format(Number(tarif.prix))}</p>
                        </li>
                    ))}
                </ul>
                <p className="max-w-prose">
                    Les places se règlent à la caisse, sur place. Il n'est pas possible de réserver en ligne.
                </p>
            </section>

            <section id="accessibilite" className="flex flex-col gap-4">
                <h2 className="titre-section">Accessibilité</h2>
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
                <h2 className="titre-section">Restauration</h2>
                <p className="max-w-prose">
                    Le comptoir du hall sert pop-corn, boissons et glaces, 30 minutes avant chaque séance. Vous pouvez
                    emporter boissons et pop-corn en salle.
                </p>
            </section>

            <section id="salles" className="flex flex-col gap-4">
                <h2 className="titre-section">Les salles</h2>
                <ul className="list max-w-xl">
                    {salles.map((salle) => (
                        <li key={salle.id} className="list-row items-center">
                            <p className="list-col-grow font-semibold">Salle {salle.nom}</p>
                            <p>{salle.capacite} places</p>
                        </li>
                    ))}
                </ul>
            </section>
        </div>
    );
}

export default InfosPratiques;
