import { useState, useEffect } from "react";
import { useAuth } from "../auth/useAuth";
import { Link } from "react-router";
import { Heart } from "lucide-react";
import { apiCall } from "../api/client";
import type { Movie } from "../types";

type WishButtonProps = {
    movieId: number;
};

function WishButton({ movieId }: WishButtonProps) {
    const { user } = useAuth();
    const [isWished, setIsWished] = useState(false);

    useEffect(() => {
        if (!user) {
            return;
        }
        async function loadWishes() {
            try {
                const wishedMovies = await apiCall<Movie[]>("/api/wishes");
                const isInList = wishedMovies.some((movie) => movie.id === movieId);
                // ? je mets à jour l'état du coeur
                setIsWished(isInList);
            } catch {
                // ? Panne : le coeur reste vide
            }
        }

        loadWishes();
    }, [user, movieId]);

    // ? Au clic : retire le film s'il est en envie, sinon l'ajoute
    async function handleClick() {
        try {
            // ? await : on attend la réponse du serveur avant de changer le cœur
            if (isWished) {
                await apiCall(`/api/wishes/${movieId}`, { method: "DELETE" });
            } else {
                await apiCall(`/api/wishes/${movieId}`, { method: "POST" });
            }
            setIsWished(!isWished);
        } catch {
            // ? Le cœur ne change pas
        }
    }

    if (!user) {
        return (
            <Link to="/connexion" className="btn btn-outline">
                Se connecter pour l'ajouter à mes envies
            </Link>
        );
    } else {
        return (
            <button type="button" className="btn btn-primary btn-outline" onClick={handleClick} aria-pressed={isWished}>
                <Heart aria-hidden={true} fill={isWished ? "currentColor" : "none"} />
                Envie de le voir
            </button>
        );
    }
}

export default WishButton;
