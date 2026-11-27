export const formatScreening = new Intl.DateTimeFormat("fr-FR", {
    weekday: "long",
    day: "numeric",
    month: "long",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Europe/Paris",
});

export const formatYear = new Intl.DateTimeFormat("fr-FR", {
    year: "numeric",
    timeZone: "UTC",
});
