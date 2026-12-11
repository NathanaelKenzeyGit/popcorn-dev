import { formatScreening } from "../../dates";

type ScreeningTimeProps = {
    // ? La date brute envoyée par l'API (ISO 8601), formatée ici pour l'affichage
    startsAt: string;
};

// ! ScreeningTime : l'heure d'une séance, partagée par la programmation, la fiche du film et le tableau du gérant
function ScreeningTime({ startsAt }: ScreeningTimeProps) {
    // ? dateTime garde la date brute pour les machines, le texte formaté est pour le visiteur
    return <time dateTime={startsAt}>{formatScreening.format(new Date(startsAt))}</time>;
}

export default ScreeningTime;
