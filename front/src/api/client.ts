// ? Une erreur qui garde le code de la réponse : 404, 500, 502…
export class ApiError extends Error {
    // ? Le code HTTP de la réponse
    status: number;

    constructor(status: number, message: string) {
        // ? super : laisse la classe Error ranger le message
        super(message);
        this.status = status;
    }
}

// ? Le seul endroit du front qui appelle fetch
// ? <T> : le type des données attendues, choisi à l'appel
export async function apiCall<T>(url: string, options: RequestInit = {}): Promise<T> {
    const response = await fetch(url, {
        ...options,
        // ? Accept : Symfony répond ses erreurs en JSON, pas en page HTML
        headers: { Accept: "application/json" },
    });

    // ? fetch ne lève pas d'erreur sur un 404 ou un 500 : c'est à nous de le faire
    if (!response.ok) {
        throw new ApiError(response.status, "Erreur " + response.status);
    }

    // ? Lit le corps de la réponse et le transforme en objet JS
    return response.json();
}
