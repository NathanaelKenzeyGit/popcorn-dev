type VersionBadgeProps = { version: "VF" | "VOSTFR" };

const longForms = {
    VF: "Version française",
    VOSTFR: "Version originale sous-titrée en français",
};

function VersionBadge({ version }: VersionBadgeProps) {
    const color = version === "VF" ? "badge-outline" : "badge-secondary";
    return (
        <span className={`badge ${color}`} title={longForms[version]}>
            {version}
        </span>
    );
}

export default VersionBadge;
