import { Link } from "react-router";

const services = [
    {
        title: "Accessibilité",
        text: "Entrée et salles de plain-pied, emplacements pour fauteuils roulants, boucle magnétique en salle Truffaut.",
        link: "/infos-pratiques#accessibilite",
        linkLabel: "Voir l'accessibilité",
    },
    {
        title: "Restauration",
        text: "Pop-corn, boissons et glaces au comptoir du hall, 30 minutes avant chaque séance.",
        link: "/infos-pratiques#restauration",
        linkLabel: "Voir la restauration",
    },
    {
        title: "Privatisation",
        text: "Louez une salle de 60 ou 125 places pour un anniversaire ou une soirée d'entreprise. La demande se fait par le formulaire de contact.",
        link: "/contact",
        linkLabel: "Faire une demande",
    },
];

// ! ServicesBanner : les trois services du cinéma (accessibilité, restauration, privatisation), en cartes
function ServicesBanner() {
    return (
        <section className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-12">
            <h2 className="section-title">Sur place et sur mesure</h2>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                {services.map((service) => (
                    <article key={service.title} className="card card-border bg-base-100">
                        <div className="card-body">
                            <h3 className="card-title">{service.title}</h3>
                            <p className="text-base-content/70">{service.text}</p>
                            <div className="card-actions">
                                <Link to={service.link} className="link">
                                    {service.linkLabel}
                                </Link>
                            </div>
                        </div>
                    </article>
                ))}
            </div>
        </section>
    );
}

export default ServicesBanner;
