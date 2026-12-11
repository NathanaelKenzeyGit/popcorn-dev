type Stat = {
    label: string;
    value: number;
};

type StatsBannerProps = {
    stats: Stat[];
};

// ! StatsBanner : les chiffres du cinéma, reçus en prop, en liste de définitions (dl)
function StatsBanner({ stats }: StatsBannerProps) {
    return (
        <section aria-label="Le cinéma en chiffres" className="mx-auto container px-6 pt-12">
            <dl className="stats stats-vertical w-full border border-base-300 sm:stats-horizontal">
                {stats.map((stat) => (
                    <div key={stat.label} className="stat">
                        <dt className="stat-title">{stat.label}</dt>
                        <dd className="stat-value">{stat.value}</dd>
                    </div>
                ))}
            </dl>
        </section>
    );
}

export default StatsBanner;
