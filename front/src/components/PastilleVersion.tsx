type PastilleVersionProps = { version: "VF" | "VOSTFR" };

const formesLongues = {
    VF: "Version française",
    VOSTFR: "Version originale sous-titrée en français",
};

function PastilleVersion({ version }: PastilleVersionProps) {
    const couleur = version === "VF" ? "badge-outline" : "badge-secondary";
    return (
        <span className={`badge ${couleur}`} title={formesLongues[version]}>
            {version}
        </span>
    );
}

export default PastilleVersion;
