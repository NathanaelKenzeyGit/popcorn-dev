type VersionBadgeProps = { version: "VF" | "VOSTFR" };

const longForms = {
    VF: "Version française",
    VOSTFR: "Version originale sous-titrée en français",
};

// ! VersionBadge : le badge VF ou VOSTFR d'une séance, avec la forme longue au survol
function VersionBadge({ version }: VersionBadgeProps) {
    const color = version === "VF" ? "badge-outline" : "badge-secondary";
    return (
        <span className={`badge ${color}`} title={longForms[version]}>
            {version}
        </span>
    );
}

export default VersionBadge;
