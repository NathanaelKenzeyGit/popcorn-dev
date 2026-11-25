export type Film = {
    id: number;
    titre: string;
    synopsis: string;
    duree: number;
    dateSortie: string;
    realisateur: string;
    affiche: string | null;
    genres: string[];
};
export type Salle = {
    id: number;
    nom: string;
    capacite: number;
};
export type Seance = {
    id: number;
    film: Film;
    salle: Salle;
    version: "VF" | "VOSTFR";
    dateHeureDebut: string;
};
export type Tarif = {
    id: number;
    libelle: string;
    prix: string;
    conditions: string | null;
};
