import type { Film, Salle, Tarif, Seance } from "./types";

export const films: Film[] = [
    {
        id: 1,
        titre: "Anatomie d'une chute",
        synopsis:
            "Sandra, écrivaine, vit dans un chalet des Alpes avec son mari Samuel et leur fils malvoyant. Quand Samuel est retrouvé mort au pied de la maison, elle est accusée. Le procès dissèque leur couple.",
        duree: 151,
        dateSortie: "2023-08-23",
        realisateur: "Justine Triet",
        affiche: null,
        genres: ["Drame"],
    },
    {
        id: 2,
        titre: "Le Règne animal",
        synopsis:
            "Dans un monde où certains humains se transforment peu à peu en animaux, François part dans le Sud-Ouest avec son fils Émile pour rester près de sa femme, touchée par la mutation.",
        duree: 127,
        dateSortie: "2023-10-04",
        realisateur: "Thomas Cailley",
        affiche: null,
        genres: ["Fantastique", "Drame"],
    },
    {
        id: 3,
        titre: "Perfect Days",
        synopsis:
            "Hirayama nettoie les toilettes publiques de Tokyo. Sa vie est réglée : ses cassettes, ses livres, les arbres qu'il photographie. Des rencontres inattendues laissent peu à peu deviner son passé.",
        duree: 123,
        dateSortie: "2023-11-29",
        realisateur: "Wim Wenders",
        affiche: null,
        genres: ["Drame"],
    },
    {
        id: 4,
        titre: "Le Garçon et le Héron",
        synopsis:
            "Pendant la guerre, Mahito perd sa mère et part vivre à la campagne. Un héron cendré qui parle l'attire vers une tour abandonnée, porte d'un autre monde.",
        duree: 125,
        dateSortie: "2023-11-01",
        realisateur: "Hayao Miyazaki",
        affiche: null,
        genres: ["Animation", "Fantastique"],
    },
    {
        id: 5,
        titre: "Les Quatre Cents Coups",
        synopsis:
            "À Paris, le jeune Antoine Doinel, délaissé par ses parents, enchaîne l'école buissonnière, les mensonges et les petits vols, jusqu'au centre pour mineurs.",
        duree: 99,
        dateSortie: "1959-06-03",
        realisateur: "François Truffaut",
        affiche: null,
        genres: ["Comédie dramatique"],
    },
    {
        id: 6,
        titre: "Mon oncle",
        synopsis:
            "Monsieur Hulot, rêveur maladroit, habite un vieux quartier populaire. Sa sœur et son beau-frère vivent dans une villa ultramoderne, mais leur fils Gérard préfère de loin la compagnie de son oncle.",
        duree: 110,
        dateSortie: "1958-05-10",
        realisateur: "Jacques Tati",
        affiche: null,
        genres: ["Comédie"],
    },
];
export const salles: Salle[] = [
    { id: 1, nom: "Truffaut", capacite: 125 },
    { id: 2, nom: "Tati", capacite: 60 },
];

export const tarifs: Tarif[] = [
    { id: 1, libelle: "Plein tarif", prix: "9.50", conditions: null },
    {
        id: 2,
        libelle: "Tarif réduit",
        prix: "7.00",
        conditions: "Étudiants, demandeurs d'emploi, plus de 65 ans, sur justificatif",
    },
    { id: 3, libelle: "Moins de 14 ans", prix: "5.00", conditions: null },
    {
        id: 4,
        libelle: "Carte 10 places",
        prix: "65.00",
        conditions: "Valable un an, non nominative",
    },
];

export const seances: Seance[] = [
    // Salle Truffaut
    { id: 1, dateHeureDebut: "2026-11-25T14:00:00+01:00", version: "VF", film: films[3], salle: salles[0] },
    { id: 2, dateHeureDebut: "2026-11-25T18:00:00+01:00", version: "VOSTFR", film: films[2], salle: salles[0] },
    { id: 3, dateHeureDebut: "2026-11-25T20:30:00+01:00", version: "VF", film: films[0], salle: salles[0] },
    { id: 4, dateHeureDebut: "2026-11-26T18:00:00+01:00", version: "VF", film: films[1], salle: salles[0] },
    { id: 5, dateHeureDebut: "2026-11-26T20:45:00+01:00", version: "VOSTFR", film: films[2], salle: salles[0] },
    { id: 6, dateHeureDebut: "2026-11-28T16:00:00+01:00", version: "VOSTFR", film: films[3], salle: salles[0] },
    { id: 7, dateHeureDebut: "2026-11-28T20:30:00+01:00", version: "VF", film: films[0], salle: salles[0] },
    // Salle Tati
    { id: 8, dateHeureDebut: "2026-11-25T18:30:00+01:00", version: "VF", film: films[4], salle: salles[1] },
    { id: 9, dateHeureDebut: "2026-11-25T20:45:00+01:00", version: "VF", film: films[5], salle: salles[1] },
    { id: 10, dateHeureDebut: "2026-11-27T20:30:00+01:00", version: "VF", film: films[4], salle: salles[1] },
    { id: 11, dateHeureDebut: "2026-11-28T18:00:00+01:00", version: "VF", film: films[5], salle: salles[1] },
    { id: 12, dateHeureDebut: "2026-11-29T11:00:00+01:00", version: "VF", film: films[3], salle: salles[1] },
];
