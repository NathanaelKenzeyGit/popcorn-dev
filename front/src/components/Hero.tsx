import { Link } from "react-router";

type HeroProps = {
    titre: string;
    texte: string;
    lien: string;
    libelleLien: string;
};

function Hero({ titre, texte, lien, libelleLien }: HeroProps) {
    return (
        <section className="bg-accent text-accent-content">
            <div className="mx-auto flex max-w-6xl flex-col items-start gap-4 px-6 py-12">
                <h1 className="titre-page">{titre}</h1>
                <p className="text-xl">{texte}</p>
                <Link to={lien} className="btn btn-primary">
                    {libelleLien}
                </Link>
            </div>
        </section>
    );
}

export default Hero;
