type Chiffre = {
    libelle: string;
    valeur: number;
};

type BandeauChiffresProps = {
    chiffres: Chiffre[];
};

function BandeauChiffres({ chiffres }: BandeauChiffresProps) {
    return (
        <section aria-label="Le cinéma en chiffres" className="mx-auto max-w-6xl px-6 pt-12">
            <dl className="stats stats-vertical w-full border border-base-300 sm:stats-horizontal">
                {chiffres.map((chiffre) => (
                    <div key={chiffre.libelle} className="stat">
                        <dt className="stat-title">{chiffre.libelle}</dt>
                        <dd className="stat-value">{chiffre.valeur}</dd>
                    </div>
                ))}
            </dl>
        </section>
    );
}

export default BandeauChiffres;
