<?php

namespace App\DataFixtures;

use App\Entity\Genre;
use App\Entity\Movie;
use App\Entity\Rate;
use App\Entity\Room;
use App\Entity\Screening;
use App\Entity\User;
use Doctrine\Bundle\FixturesBundle\Fixture;
use Doctrine\Persistence\ObjectManager;
use Symfony\Component\PasswordHasher\Hasher\UserPasswordHasherInterface;

class AppFixtures extends Fixture
{
    // ! __construct : reçoit l'outil qui hache les mots de passe des comptes d'essai
    public function __construct(private UserPasswordHasherInterface $hasher) {}

    // ! load : remplit la base du jeu d'essai (genres, salles, tarifs, films, séances, comptes)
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
        // ? Dates relatives (« dans 2 jours à 20 h 45 ») : le jeu d'essai reste à venir, quel que soit le jour où on le charge
        $schedule = [
            ['+1 day 18:00', 'VF', $regne, $truffaut],
            ['+1 day 20:30', 'VF', $anatomie, $truffaut],
            ['+2 days 20:45', 'VOSTFR', $perfect, $tati],
            ['+3 days 14:00', 'VF', $regne, $tati],
            ['+4 days 20:30', 'VF', $anatomie, $truffaut],
            ['+5 days 18:00', 'VOSTFR', $perfect, $truffaut],
            ['+6 days 16:00', 'VF', $regne, $tati],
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

        //  ? Un seul envoi à la base
        $manager->flush();
    }
}
