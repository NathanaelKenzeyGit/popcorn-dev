import type { Movie, Room, Rate, Screening } from "./types";

export const movies: Movie[] = [
    {
        id: 1,
        title: "Anatomie d'une chute",
        synopsis:
            "Sandra, écrivaine, vit dans un chalet des Alpes avec son mari Samuel et leur fils malvoyant. Quand Samuel est retrouvé mort au pied de la maison, elle est accusée. Le procès dissèque leur couple.",
        duration: 151,
        releaseDate: "2023-08-23",
        director: "Justine Triet",
        poster: null,
        genres: ["Drame"],
    },
    {
        id: 2,
        title: "Le Règne animal",
        synopsis:
            "Dans un monde où certains humains se transforment peu à peu en animaux, François part dans le Sud-Ouest avec son fils Émile pour rester près de sa femme, touchée par la mutation.",
        duration: 127,
        releaseDate: "2023-10-04",
        director: "Thomas Cailley",
        poster: null,
        genres: ["Fantastique", "Drame"],
    },
    {
        id: 3,
        title: "Perfect Days",
        synopsis:
            "Hirayama nettoie les toilettes publiques de Tokyo. Sa vie est réglée : ses cassettes, ses livres, les arbres qu'il photographie. Des rencontres inattendues laissent peu à peu deviner son passé.",
        duration: 123,
        releaseDate: "2023-11-29",
        director: "Wim Wenders",
        poster: null,
        genres: ["Drame"],
    },
    {
        id: 4,
        title: "Le Garçon et le Héron",
        synopsis:
            "Pendant la guerre, Mahito perd sa mère et part vivre à la campagne. Un héron cendré qui parle l'attire vers une tour abandonnée, porte d'un autre monde.",
        duration: 125,
        releaseDate: "2023-11-01",
        director: "Hayao Miyazaki",
        poster: null,
        genres: ["Animation", "Fantastique"],
    },
    {
        id: 5,
        title: "Les Quatre Cents Coups",
        synopsis:
            "À Paris, le jeune Antoine Doinel, délaissé par ses parents, enchaîne l'école buissonnière, les mensonges et les petits vols, jusqu'au centre pour mineurs.",
        duration: 99,
        releaseDate: "1959-06-03",
        director: "François Truffaut",
        poster: null,
        genres: ["Comédie dramatique"],
    },
    {
        id: 6,
        title: "Mon oncle",
        synopsis:
            "Monsieur Hulot, rêveur maladroit, habite un vieux quartier populaire. Sa sœur et son beau-frère vivent dans une villa ultramoderne, mais leur fils Gérard préfère de loin la compagnie de son oncle.",
        duration: 110,
        releaseDate: "1958-05-10",
        director: "Jacques Tati",
        poster: null,
        genres: ["Comédie"],
    },
];
export const rooms: Room[] = [
    { id: 1, name: "Truffaut", capacity: 125 },
    { id: 2, name: "Tati", capacity: 60 },
];

export const rates: Rate[] = [
    { id: 1, label: "Plein tarif", price: "9.50", conditions: null },
    {
        id: 2,
        label: "Tarif réduit",
        price: "7.00",
        conditions: "Étudiants, demandeurs d'emploi, plus de 65 ans, sur justificatif",
    },
    { id: 3, label: "Moins de 14 ans", price: "5.00", conditions: null },
    {
        id: 4,
        label: "Carte 10 places",
        price: "65.00",
        conditions: "Valable un an, non nominative",
    },
];

export const screenings: Screening[] = [
    // Salle Truffaut
    { id: 1, startsAt: "2026-11-25T14:00:00+01:00", version: "VF", movie: movies[3], room: rooms[0] },
    { id: 2, startsAt: "2026-11-25T18:00:00+01:00", version: "VOSTFR", movie: movies[2], room: rooms[0] },
    { id: 3, startsAt: "2026-11-25T20:30:00+01:00", version: "VF", movie: movies[0], room: rooms[0] },
    { id: 4, startsAt: "2026-11-26T18:00:00+01:00", version: "VF", movie: movies[1], room: rooms[0] },
    { id: 5, startsAt: "2026-11-26T20:45:00+01:00", version: "VOSTFR", movie: movies[2], room: rooms[0] },
    { id: 6, startsAt: "2026-11-28T16:00:00+01:00", version: "VOSTFR", movie: movies[3], room: rooms[0] },
    { id: 7, startsAt: "2026-11-28T20:30:00+01:00", version: "VF", movie: movies[0], room: rooms[0] },
    // Salle Tati
    { id: 8, startsAt: "2026-11-25T18:30:00+01:00", version: "VF", movie: movies[4], room: rooms[1] },
    { id: 9, startsAt: "2026-11-25T20:45:00+01:00", version: "VF", movie: movies[5], room: rooms[1] },
    { id: 10, startsAt: "2026-11-27T20:30:00+01:00", version: "VF", movie: movies[4], room: rooms[1] },
    { id: 11, startsAt: "2026-11-28T18:00:00+01:00", version: "VF", movie: movies[5], room: rooms[1] },
    { id: 12, startsAt: "2026-11-29T11:00:00+01:00", version: "VF", movie: movies[3], room: rooms[1] },
];
