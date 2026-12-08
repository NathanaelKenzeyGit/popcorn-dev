import Badge from "../ui/Badge";

type VersionBadgeProps = { version: "VF" | "VOSTFR" };

// ? La forme longue de chaque version, lue au survol
const longForms = {
    VF: "Version française",
    VOSTFR: "Version originale sous-titrée en français",
};

// ! VersionBadge : le badge VF ou VOSTFR d'une séance, avec la forme longue au survol
function VersionBadge({ version }: VersionBadgeProps) {
    // ? La variante se déduit de la version : pas besoin de la passer en prop
    const variant = version === "VF" ? "outline" : "secondary";

    return (
        <Badge variant={variant} title={longForms[version]}>
            {version}
        </Badge>
    );
}

export default VersionBadge;
