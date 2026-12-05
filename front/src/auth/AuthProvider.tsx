import { useEffect, useState, type ReactNode } from "react";
import { AuthContext } from "./useAuth";
import { apiCall } from "../api/client";
import type { User } from "../types";

// ! AuthProvider : garde la personne connectée et la diffuse à toute l'application
function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);

    // ! refreshUser : la seule question posée au serveur : qui est connecté ? (200 : quelqu'un ; 401 : personne)
    async function refreshUser() {
        try {
            // ? 200 : le serveur renvoie la personne connectée
            const currentUser = await apiCall<User>("/api/current-user");
            setUser(currentUser);
        } catch {
            // ? 401 : personne n'est connecté (ou le serveur ne répond pas)
            setUser(null);
        } finally {
            // ? Réussi ou non, on sait maintenant : la navbar peut s'afficher
            setLoading(false);
        }
    }
    // ! useEffect : demande une fois, au démarrage, qui est connecté
    // ? Au chargement de la page, React a tout oublié, mais le cookie est toujours là
    useEffect(() => {
        refreshUser();
    }, []);
    return <AuthContext value={{ user, loading, refreshUser }}>{children}</AuthContext>;
}
export default AuthProvider;
