// ! ApiError : une erreur qui garde le code de la réponse (404, 422, 500…) et les messages du serveur
export class ApiError extends Error {
    // ? Le code HTTP de la réponse
    status: number;
    // ? Les messages du serveur, un par champ (réponse 422)
    errors: Record<string, string>;

    // ! constructor : range le code, le message et les messages par champ dans l'erreur
    constructor(status: number, message: string, errors: Record<string, string> = {}) {
        // ? super : laisse la classe Error ranger le message
        super(message);
        this.status = status;
        this.errors = errors;
    }
}

// ! apiCall : le seul endroit du front qui appelle fetch ; rend les données, ou lève une ApiError
// ? <T> : le type des données attendues, choisi à l'appel
export async function apiCall<T>(url: string, options: RequestInit = {}): Promise<T> {
    // ? Un seul envoi : la requête part une fois, avec les étiquettes préparées
    const response = await fetch(url, {
        ...options,
        // ? Un fichier (FormData) : seulement Accept, le navigateur écrit lui-même le Content-Type multipart
        // ? Sinon : le corps est du JSON, on le dit au serveur
        headers:
            options.body instanceof FormData
                ? { Accept: "application/json" }
                : { Accept: "application/json", "Content-Type": "application/json" },
    });

    // ? fetch ne lève pas d'erreur sur un 404, un 422 ou un 500 : c'est à nous de le faire
    if (!response.ok) {
        let errors = {};
        let message = "Erreur " + response.status;
        try {
            // ? Un 422 porte ses messages : { errors: { name: "…" } }
            // ? Un autre refus porte un seul message : { error: "Identifiants invalides." }
            const body = await response.json();
            errors = body.errors ?? {};
            message = body.error ?? message;
        } catch {
            // ? Une page d'erreur HTML : pas de JSON à lire, pas de messages
        }
        throw new ApiError(response.status, message, errors);
    }
    // ? 204 : réussi, mais pas de corps à lire (la déconnexion)
    if (response.status === 204) {
        return undefined as T;
    }
    // ? Lit le corps de la réponse et le transforme en objet JS
    return response.json();
}
