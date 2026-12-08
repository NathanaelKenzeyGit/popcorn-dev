import type { ReactNode } from "react";

type SectionProps = {
    title: string;
    children: ReactNode;
};

// ! Section : une section de page avec son titre (h2), qui reçoit son contenu par children
function Section({ title, children }: SectionProps) {
    return (
        <section className="mx-auto flex flex-col gap-6 px-6 py-12 max-w-6xl">
            <h2 className="section-title">{title}</h2>
            {children}
        </section>
    );
}
export default Section;
