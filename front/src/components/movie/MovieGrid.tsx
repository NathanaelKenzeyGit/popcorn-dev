import type { ReactNode } from "react";

type MovieGridProps = {
    children: ReactNode;
};

// ! MovieGrid : la grille des cartes de films

function MovieGrid({ children }: MovieGridProps) {
    return <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">{children}</div>;
}

export default MovieGrid;
