<?php

namespace App\DataFixtures;

use App\Entity\Genre;
use App\Entity\Movie;
use App\Entity\Rate;
use App\Entity\Review;
use App\Entity\Room;
use App\Entity\Screening;
use App\Entity\User;
use Doctrine\Bundle\FixturesBundle\Fixture;
use Doctrine\Persistence\ObjectManager;
use Symfony\Component\PasswordHasher\Hasher\UserPasswordHasherInterface;

class AppFixtures extends Fixture
{
    public function __construct(private UserPasswordHasherInterface $hasher) {}

    public function load(ObjectManager $manager): void
    {
        // ? Les genres
        $drama = (new Genre())->setLabel('Drame');
        $fantasy = (new Genre())->setLabel('Fantastique');
        $manager->persist($drama);
        $manager->persist($fantasy);

        // ? Les salles
        $truffaut = (new Room())->setName('Truffaut')->setCapacity(125);
        $tati = (new Room())->setName('Tati')->setCapacity(60);
        $manager->persist($truffaut);
        $manager->persist($tati);

        // ? Les tarifs
        $fullRate = (new Rate())->setLabel('Plein tarif')->setPrice('9.50');
        $reducedRate = (new Rate())
            ->setLabel('Tarif réduit')
            ->setPrice('7.00')
            ->setConditions("Étudiants, demandeurs d'emploi, plus de 65 ans, sur justificatif");
        $childRate = (new Rate())->setLabel('Moins de 14 ans')->setPrice('5.00');
        $manager->persist($fullRate);
        $manager->persist($reducedRate);
        $manager->persist($childRate);

        // ?  Les films
        $anatomie = (new Movie())
            ->setTitle("Anatomie d'une chute")
            ->setSynopsis('Sandra, écrivaine, est accusée après la mort de son mari. Le procès dissèque leur couple.')
            ->setDuration(151)
            ->setReleaseDate(new \DateTimeImmutable('2023-08-23'))
            ->setDirector('Justine Triet')
            ->addGenre($drama);
        $regne = (new Movie())
            ->setTitle('Le Règne animal')
            ->setSynopsis('Dans un monde où certains humains se transforment en animaux, François part dans le Sud-Ouest avec son fils.')
            ->setDuration(127)
            ->setReleaseDate(new \DateTimeImmutable('2023-10-04'))
            ->setDirector('Thomas Cailley')
            ->addGenre($fantasy)
            ->addGenre($drama);
        $perfect = (new Movie())
            ->setTitle('Perfect Days')
            ->setSynopsis('Hirayama nettoie les toilettes publiques de Tokyo. Des rencontres laissent deviner son passé.')
            ->setDuration(123)
            ->setReleaseDate(new \DateTimeImmutable('2023-11-29'))
            ->setDirector('Wim Wenders')
            ->addGenre($drama);
        $manager->persist($anatomie);
        $manager->persist($regne);
        $manager->persist($perfect);

        // ? Les séances : date, version, film, salle
        $schedule = [
            ['2026-11-30 18:00', 'VF', $regne, $truffaut],
            ['2026-11-30 20:30', 'VF', $anatomie, $truffaut],
            ['2026-12-01 20:45', 'VOSTFR', $perfect, $tati],
            ['2026-12-02 14:00', 'VF', $regne, $tati],
            ['2026-12-04 20:30', 'VF', $anatomie, $truffaut],
            ['2026-12-05 18:00', 'VOSTFR', $perfect, $truffaut],
            ['2026-12-06 16:00', 'VF', $regne, $tati],
        ];
        foreach ($schedule as [$date, $version, $movie, $room]) {
            $screening = (new Screening())
                ->setStartsAt(new \DateTimeImmutable($date))
                ->setVersion($version)
                ->setMovie($movie)
                ->setRoom($room);
            $manager->persist($screening);
        }

        // ? Les comptes : un gérant, un membre
        $managerAccount = (new User())
            ->setEmail('gerant@popcorn.test')
            ->setNickname('Gérant')
            ->setRoles(['ROLE_MANAGER'])
            ->setRegisteredAt(new \DateTimeImmutable());
        $managerAccount->setPassword($this->hasher->hashPassword($managerAccount, 'popcorn-gerant'));
        $manager->persist($managerAccount);

        $memberAccount = (new User())
            ->setEmail('membre@popcorn.test')
            ->setNickname('Camille')
            ->setRegisteredAt(new \DateTimeImmutable());
        $memberAccount->setPassword($this->hasher->hashPassword($memberAccount, 'popcorn-membre'));
        $manager->persist($memberAccount);

        //  ? Les avis : un avec commentaire, un sans
        $review1 = (new Review())
            ->setRating(5)
            ->setComment('Un procès qui tient en haleine jusqu\'au bout.')
            ->setPublishedAt(new \DateTimeImmutable('2026-11-20 21:15'))
            ->setMovie($anatomie)
            ->setAuthor($memberAccount);
        $review2 = (new Review())
            ->setRating(4)
            ->setPublishedAt(new \DateTimeImmutable('2026-11-22 10:05'))
            ->setMovie($perfect)
            ->setAuthor($memberAccount);
        $manager->persist($review1);
        $manager->persist($review2);

        //  ? Un seul envoi à la base
        $manager->flush();
    }
}
