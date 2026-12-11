<?php

namespace App\Tests\Service;

use App\Entity\Movie;
use App\Entity\Room;
use App\Entity\Screening;
use App\Service\RoomSchedule;
use PHPUnit\Framework\TestCase;

// ? Tests unitaires de la règle du chevauchement : pas de base, pas de Symfony, des objets créés avec new.
class RoomScheduleTest extends TestCase
{
    private RoomSchedule $roomSchedule;
    private Room $truffaut;
    private Movie $dune;

    // ? Avant chaque test : un service neuf, la salle Truffaut et le film Dune.
    protected function setUp(): void
    {
        $this->roomSchedule = new RoomSchedule();
        $this->truffaut = (new Room())->setName("Truffaut");
        // ? 152 minutes + 15 de battement : une séance à 20 h 30 occupe la salle jusqu'à 23 h 17.
        $this->dune = (new Movie())->setTitle("Dune")->setDuration(152);
    }

    // ? Une séance posée pendant une autre, dans la même salle, est trouvée.
    public function testOverlapInSameRoomIsFound(): void
    {
        // ? La salle est occupée de 20 h à 22 h 47 ; on veut poser une séance à 20 h 30.
        $firstScreening = $this->buildScreening("2026-12-05 20:00", $this->truffaut);
        $secondScreening = $this->buildScreening("2026-12-05 20:30", $this->truffaut);

        $result = $this->roomSchedule->findOverlappingScreening($secondScreening, [$firstScreening]);

        // ? assertSame : on attend la séance qui gêne elle-même, celle de 20 h.
        $this->assertSame($firstScreening, $result);
    }


    // ? Fabrique une séance de Dune, à l'heure et dans la salle demandées.
    private function buildScreening(string $startsAt, Room $room): Screening
    {
        return (new Screening())->setMovie($this->dune)->setRoom($room)->setStartsAt(new \DateTimeImmutable($startsAt));
    }

    // ? La salle est occupée jusqu'à la fin du film, plus le battement de 15 minutes.
    public function testScreeningEndIncludesBuffer(): void
    {
        // ? Préparer : une séance de Dune à 20 h 30 en salle Truffaut.
        $screening = $this->buildScreening("2026-12-05 20:30", $this->truffaut);

        // ? Agir : calculer sa fin.
        $end = $this->roomSchedule->computeScreeningEnd($screening);

        // ? Affirmer : 20 h 30 + 152 min + 15 min = 23 h 17.
        $this->assertEquals(new \DateTimeImmutable("2026-12-05 23:17"), $end);
    }

    // ? Valeur limite : une séance peut commencer pile à la minute où la salle se libère.
    public function testScreeningMayStartWhenRoomIsFree(): void
    {
        // ? 20 h + 152 min + 15 min = 22 h 47. Avec <= au lieu de < dans le service, ce test passe au rouge.
        $firstScreening = $this->buildScreening("2026-12-05 20:00", $this->truffaut);
        $secondScreening = $this->buildScreening("2026-12-05 22:47", $this->truffaut);

        $result = $this->roomSchedule->findOverlappingScreening($secondScreening, [$firstScreening]);

        $this->assertNull($result);
    }

    // ? Une séance d'une autre salle ne gêne pas, même à la même heure.
    public function testOtherRoomDoesNotBlock(): void
    {
        // ? Tati ne sert qu'à ce test : variable locale, pas de propriété.
        $tati = (new Room())->setName("Tati");

        $firstScreening = $this->buildScreening("2026-12-05 20:30", $this->truffaut);
        $secondScreening = $this->buildScreening("2026-12-05 21:00", $tati);

        $result = $this->roomSchedule->findOverlappingScreening($secondScreening, [$firstScreening]);

        $this->assertNull($result);
    }

    // ? Quand on modifie une séance, elle est encore dans la liste : elle ne doit pas se gêner elle-même.
    public function testScreeningDoesNotBlockItself(): void
    {
        $firstScreening = $this->buildScreening("2026-12-05 20:30", $this->truffaut);

        $result = $this->roomSchedule->findOverlappingScreening($firstScreening, [$firstScreening]);

        $this->assertNull($result);
    }

    // ? Le message de refus dit au gérant quelle salle, quels horaires et quel film.
    public function testOverlapMessageNamesBlockingScreening(): void
    {
        $firstScreening = $this->buildScreening("2026-12-05 20:30", $this->truffaut);

        // ? L'attendu est écrit à la main : on ne le demande jamais au code qu'on teste.
        $expected = "La salle Truffaut est occupée de 20 h 30 à 23 h 17 par Dune.";

        $result = $this->roomSchedule->buildOverlapMessage($firstScreening);

        $this->assertSame($expected, $result);
    }
}
