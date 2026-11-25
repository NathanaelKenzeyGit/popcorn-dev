import { Link } from "react-router";

const services = [
    {
        titre: "Accessibilité",
        texte: "Entrée et salles de plain-pied, emplacements pour fauteuils roulants, boucle magnétique en salle Truffaut.",
        lien: "/infos-pratiques#accessibilite",
        libelleLien: "Voir l'accessibilité",
    },
    {
        titre: "Restauration",
        texte: "Pop-corn, boissons et glaces au comptoir du hall, 30 minutes avant chaque séance.",
        lien: "/infos-pratiques#restauration",
        libelleLien: "Voir la restauration",
    },
    {
        titre: "Privatisation",
        texte: "Louez une salle de 60 ou 125 places pour un anniversaire ou une soirée d'entreprise. La demande se fait par le formulaire de contact.",
        lien: "/contact",
        libelleLien: "Faire une demande",
    },
];

function BandeauServices() {
    return (
        <section className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-12">
            <h2 className="titre-section">Sur place et sur mesure</h2>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                {services.map((service) => (
                    <article key={service.titre} className="card card-border bg-base-100">
                        <div className="card-body">
                            <h3 className="card-title">{service.titre}</h3>
                            <p className="text-base-content/70">{service.texte}</p>
                            <div className="card-actions">
                                <Link to={service.lien} className="link">
                                    {service.libelleLien}
                                </Link>
                            </div>
                        </div>
                    </article>
                ))}
            </div>
        </section>
    );
}

export default BandeauServices;
