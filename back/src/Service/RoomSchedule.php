<?php

namespace App\Service;

use App\Entity\Screening;

// ? La règle métier : deux séances ne se chevauchent pas dans une même salle.
// ? Aucune base de données ici : on reçoit des séances, on renvoie une réponse.
class RoomSchedule
{
    // ? Le temps de faire sortir le public et d'entrer le suivant, en minutes.
    public const BUFFER_MINUTES = 15;

    // ! computeScreeningEnd : l'heure où la salle se libère (début + durée du film + battement)
    // ? Fin d'occupation de la salle : début de la séance + durée du film + battement.
    public function computeScreeningEnd(Screening $screening): \DateTimeImmutable
    {
        // ? La séance → son film → sa durée en minutes, plus les 15 minutes de battement.
        $minutes = $screening->getMovie()->getDuration() + self::BUFFER_MINUTES;

        // ? modify() renvoie une nouvelle date décalée ; la date de début de la séance ne bouge pas.
        return $screening->getStartsAt()->modify("+" . $minutes . " minutes");
    }

    // ! findOverlappingScreening : la première séance qui occupe déjà la salle, ou null si elle est libre
    /**
     * ? Renvoie la première séance qui occupe déjà la salle, ou null si la place est libre.
     *
     * @param Screening[] $otherScreenings les séances déjà programmées autour de cette date
     */
    public function findOverlappingScreening(Screening $screening, array $otherScreenings): ?Screening
    {
        foreach ($otherScreenings as $other) {
            // ? La séance qu'on modifie est aussi dans la liste : elle ne se gêne pas elle-même.
            if ($other === $screening) {
                continue;
            }

            // ? Une séance d'une autre salle ne gêne pas.
            if ($other->getRoom() !== $screening->getRoom()) {
                continue;
            }

            // ? Deux créneaux se chevauchent si chacun commence avant la fin de l'autre.
            if (
                $screening->getStartsAt() < $this->computeScreeningEnd($other)
                && $other->getStartsAt() < $this->computeScreeningEnd($screening)
            ) {
                return $other;
            }
        }

        // ? Aucune séance ne gêne : la salle est libre.
        return null;
    }

    // ! buildOverlapMessage : le message de refus qui nomme la séance qui bloque la salle
    // ? Le message de refus, qui dit au gérant quelle séance occupe déjà la salle.
    public function buildOverlapMessage(Screening $blocking): string
    {
        $roomName = $blocking->getRoom()->getName();
        // ? "G \h i" : l'heure sans zéro devant, la lettre h, les minutes → « 20 h 30 ».
        $start = $blocking->getStartsAt()->format("G \h i");
        $end = $this->computeScreeningEnd($blocking)->format("G \h i");
        $movieTitle = $blocking->getMovie()->getTitle();

        return "La salle " . $roomName . " est occupée de " . $start . " à " . $end . " par " . $movieTitle . ".";
    }
}
