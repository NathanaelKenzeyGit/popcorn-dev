import type { ReactNode } from "react";

// ? Les seules variantes possibles : une faute de frappe est refusée par TypeScript
type BadgeVariant = "outline" | "secondary" | "primary-outline" | "dash";

type BadgeProps = {
    variant: BadgeVariant;
    // ? Facultatif : le texte affiché au survol
    title?: string;
    children: ReactNode;
};

// ? Chaque variante donne ses classes daisyUI écrites en entier, sinon Tailwind ne les génère pas
const badgeClass = {
    outline: "badge-outline",
    secondary: "badge-secondary",
    "primary-outline": "badge-primary badge-outline",
    dash: "badge-dash",
};

// ! Badge : une étiquette daisyUI, dont l'apparence se choisit par sa variante
function Badge({ variant, title, children }: BadgeProps) {
    return (
        // ? La classe de base badge, commune à tous, puis celles de la variante
        <span className={`badge ${badgeClass[variant]}`} title={title}>
            {children}
        </span>
    );
}

export default Badge;
