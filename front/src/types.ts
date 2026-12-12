export type Movie = {
    id: number;
    title: string;
    synopsis: string;
    duration: number;
    releaseDate: string;
    director: string;
    poster: string | null;
    genres: string[];
};
export type Room = {
    id: number;
    name: string;
    capacity: number;
};
export type Screening = {
    id: number;
    movie: Movie;
    room: Room;
    version: "VF" | "VOSTFR";
    startsAt: string;
};
export type Rate = {
    id: number;
    label: string;
    price: string;
    conditions: string | null;
};
// ? Ce que le formulaire de contact envoie
export type ContactMessage = {
    type: string;
    name: string;
    email: string;
    phone: string;
    message: string;
};
// ? Les messages d'erreur du serveur : un par champ, tous facultatifs
export type ContactErrors = {
    type?: string;
    name?: string;
    email?: string;
    phone?: string;
    message?: string;
};
// ? La personne connectée, telle que l'API la renvoie
export type User = {
    id: number;
    email: string;
    nickname: string;
    roles: string[];
};
// ? Ce que le formulaire de connexion envoie
export type Credentials = {
    email: string;
    password: string;
};
// ? Ce que le formulaire d'inscription envoie (mêmes clés que le JSON lu par Symfony)
export type Registration = {
    email: string;
    nickname: string;
    password: string;
    passwordConfirmation: string;
};
// ? Les messages du serveur, un par champ en faute (réponse 422)
export type RegistrationErrors = {
    email?: string;
    nickname?: string;
    password?: string;
    passwordConfirmation?: string;
};
