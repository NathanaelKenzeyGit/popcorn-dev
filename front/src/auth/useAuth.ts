import { createContext, useContext } from "react";
import type { User } from "../types";

// ? Ce que tout composant peut savoir sur la personne connectée
export type Auth = {
    user: User | null;
    // ? Vrai tant qu'on ne sait pas encore si quelqu'un est connecté
    loading: boolean;
    // ? Redemande au serveur qui est connecté (après une connexion ou une déconnexion)
    refreshUser: () => Promise<void>;
};

// ? Le canal : le Provider y diffuse un Auth ; null tant qu'aucun Provider n'entoure le composant
export const AuthContext = createContext<Auth | null>(null);

// ! useAuth : le hook que les composants utilisent pour savoir qui est connecté : const { user } = useAuth();

export function useAuth(): Auth {
    // ? Lit ce que le Provider diffuse sur le canal
    const auth = useContext(AuthContext);
    // ? null : le composant n'est pas entouré par <AuthProvider>
    if (!auth) {
        throw new Error("useAuth doit être utilisé dans <AuthProvider>");
    }
    // ? Ici, TypeScript sait que auth n'est plus null : c'est un Auth
    return auth;
}
