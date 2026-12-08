import { Popcorn } from "lucide-react";

type MoviePosterProps = {
    // ? L'adresse de l'affiche envoyée par l'API, ou null quand le film n'en a pas
    src: string | null;
    // ? Donné par le parent : vide sur la carte (le titre est juste en dessous), « Affiche de … » sur la fiche
    alt: string;
};

// ! MoviePoster : l'affiche d'un film, ou un visuel de remplacement au même format quand il n'en a pas
function MoviePoster({ src, alt }: MoviePosterProps) {
    if (src === null) {
        return (
            // ? Même format 2/3 que l'image
            <div className="aspect-2/3 w-full bg-base-200 flex items-center justify-center text-base-content/90">
                <Popcorn size={64} aria-hidden={true} />
            </div>
        );
    }
    return <img src={src} alt={alt} className="aspect-2/3 w-full object-cover" />;
}

export default MoviePoster;
