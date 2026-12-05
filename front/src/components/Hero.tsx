import { Link } from "react-router";

type HeroProps = {
    title: string;
    text: string;
    link: string;
    linkLabel: string;
};

// ! Hero : le bandeau de l'accueil, avec le pop-corn animé (une image fixe si moins d'animations demandées)
function Hero({ title, text, link, linkLabel }: HeroProps) {
    return (
        <div className="bg-accent">
            <div className="mx-auto flex max-w-6xl flex-col items-center gap-8 px-6 py-12 md:flex-row md:justify-between">
                <div className="flex flex-col items-start gap-4">
                    <h1 className="page-title">{title}</h1>
                    <p className="text-xl">{text}</p>
                    <Link to={link} className="btn btn-primary">
                        {linkLabel}
                    </Link>
                </div>
                <video
                    autoPlay
                    muted
                    loop
                    playsInline
                    aria-hidden="true"
                    width={1080}
                    height={1080}
                    className="w-64 shrink-0 motion-reduce:hidden md:w-96"
                >
                    <source src="/popcorn.webm" type="video/webm" />
                </video>
                <img
                    src="/popcorn-affiche.png"
                    alt=""
                    width={1080}
                    height={1080}
                    className="hidden w-64 shrink-0 motion-reduce:block md:w-96"
                />
            </div>
        </div>
    );
}

export default Hero;
