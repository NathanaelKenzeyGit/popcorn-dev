import { Link } from "react-router";

type PageHeroProps = {
    title: string;
    text: string;
    link: string;
    linkLabel: string;
    video: string;
};
// ! PageHero : le bandeau des autres pages (titre, texte, lien, vidéo passée en prop)
function PageHero({ title, text, link, linkLabel, video }: PageHeroProps) {
    return (
        <div className="bg-base-200">
            <div className="mx-auto flex max-w-6xl flex-col items-center gap-8 px-6 py-12 md:flex-row md:justify-between">
                <div className="flex flex-col items-start gap-4">
                    <h1 className="page-title whitespace-pre-line">{title}</h1>
                    <p className="text-xl">{text}</p>
                    <Link to={link} className="btn btn-primary">
                        {linkLabel}
                    </Link>
                </div>
                <video
                    src={video}
                    autoPlay
                    muted
                    loop
                    aria-hidden="true"
                    width={1080}
                    height={1080}
                    className="w-64 shrink-0 motion-reduce:hidden md:w-96"
                    playsInline
                />
            </div>
        </div>
    );
}
export default PageHero;
