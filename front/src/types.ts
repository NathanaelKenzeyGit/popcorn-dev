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
