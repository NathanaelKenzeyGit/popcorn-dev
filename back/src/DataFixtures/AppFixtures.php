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
        $scienceFiction = (new Genre())->setLabel('Science-fiction');
        $adventure = (new Genre())->setLabel('Aventure');
        $animation = (new Genre())->setLabel('Animation');
        $comedy = (new Genre())->setLabel('Comédie');
        $romance = (new Genre())->setLabel('Romance');
        foreach ([$drama, $fantasy, $scienceFiction, $adventure, $animation, $comedy, $romance] as $genre) {
            $manager->persist($genre);
        }

        // ? Les salles
        $truffaut = (new Room())->setName('Truffaut')->setCapacity(125);
        $varda = (new Room())->setName('Varda')->setCapacity(90);
        $tati = (new Room())->setName('Tati')->setCapacity(60);
        $manager->persist($truffaut);
        $manager->persist($varda);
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

        // ? Les films (durée, date de sortie en France et réalisation tirées de Wikipédia)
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
        $dune = (new Movie())
            ->setTitle('Dune : Deuxième partie')
            ->setSynopsis("Paul Atreides s'allie aux Fremen du désert d'Arrakis pour venger sa famille et affronter l'empereur.")
            ->setDuration(166)
            ->setReleaseDate(new \DateTimeImmutable('2024-02-28'))
            ->setDirector('Denis Villeneuve')
            ->addGenre($scienceFiction);
        $monteCristo = (new Movie())
            ->setTitle('Le Comte de Monte-Cristo')
            ->setSynopsis("Emprisonné à tort au château d'If, Edmond Dantès s'évade et revient, riche et méconnaissable, pour se venger.")
            ->setDuration(178)
            ->setReleaseDate(new \DateTimeImmutable('2024-06-28'))
            ->setDirector('Alexandre de La Patellière, Matthieu Delaporte')
            ->addGenre($adventure);
        $souleymane = (new Movie())
            ->setTitle("L'Histoire de Souleymane")
            ->setSynopsis("Livreur à vélo dans Paris, Souleymane a deux jours pour préparer l'entretien qui décidera de son droit d'asile.")
            ->setDuration(93)
            ->setReleaseDate(new \DateTimeImmutable('2024-10-09'))
            ->setDirector('Boris Lojkine')
            ->addGenre($drama);
        $flow = (new Movie())
            ->setTitle('Flow')
            ->setSynopsis("Un chat noir fuit une inondation sur un bateau qu'il partage avec d'autres animaux. Un film sans dialogue.")
            ->setDuration(85)
            ->setReleaseDate(new \DateTimeImmutable('2024-10-30'))
            ->setDirector('Gints Zilbalodis')
            ->addGenre($animation)
            ->addGenre($adventure);
        $robot = (new Movie())
            ->setTitle('Le Robot sauvage')
            ->setSynopsis("Échouée sur une île sauvage, la robote Roz apprend à survivre et adopte un oison orphelin.")
            ->setDuration(102)
            ->setReleaseDate(new \DateTimeImmutable('2024-10-09'))
            ->setDirector('Chris Sanders')
            ->addGenre($animation);
        $petitTruc = (new Movie())
            ->setTitle("Un p'tit truc en plus")
            ->setSynopsis("En fuite après un braquage, un père et son fils se cachent dans une colonie de vacances pour jeunes adultes en situation de handicap.")
            ->setDuration(99)
            ->setReleaseDate(new \DateTimeImmutable('2024-05-01'))
            ->setDirector('Artus')
            ->addGenre($comedy);
        $amourOuf = (new Movie())
            ->setTitle("L'Amour ouf")
            ->setSynopsis("Jackie et Clotaire tombent amoureux au lycée. La violence et la prison les séparent pendant des années.")
            ->setDuration(161)
            ->setReleaseDate(new \DateTimeImmutable('2024-10-16'))
            ->setDirector('Gilles Lellouche')
            ->addGenre($drama)
            ->addGenre($romance);
        foreach ([$anatomie, $regne, $perfect, $dune, $monteCristo, $souleymane, $flow, $robot, $petitTruc, $amourOuf] as $movie) {
            $manager->persist($movie);
        }

        // ? Les séances : date, version, film, salle
        // ? Dates relatives (« dans 2 jours à 20 h 45 ») : le jeu d'essai reste à venir, quel que soit le jour où on le charge
        // ? Grille vérifiée : dans une même salle, chaque séance commence après la fin de la précédente + 15 minutes
        $schedule = [
            ['+1 day 14:00', 'VF', $robot, $truffaut],
            ['+1 day 18:00', 'VF', $regne, $truffaut],
            ['+1 day 20:30', 'VF', $anatomie, $truffaut],
            ['+1 day 20:00', 'VOSTFR', $dune, $varda],
            ['+1 day 16:00', 'VF', $flow, $tati],

            ['+2 days 15:00', 'VF', $robot, $truffaut],
            ['+2 days 20:15', 'VF', $monteCristo, $truffaut],
            ['+2 days 20:00', 'VF', $petitTruc, $varda],
            ['+2 days 18:00', 'VF', $souleymane, $tati],
            ['+2 days 20:45', 'VOSTFR', $perfect, $tati],

            ['+3 days 20:30', 'VF', $dune, $truffaut],
            ['+3 days 20:00', 'VF', $amourOuf, $varda],
            ['+3 days 14:00', 'VF', $regne, $tati],
            ['+3 days 17:00', 'VF', $flow, $tati],

            ['+4 days 14:00', 'VF', $monteCristo, $truffaut],
            ['+4 days 20:30', 'VF', $anatomie, $truffaut],
            ['+4 days 18:30', 'VF', $souleymane, $varda],
            ['+4 days 20:45', 'VF', $petitTruc, $tati],

            ['+5 days 18:00', 'VOSTFR', $perfect, $truffaut],
            ['+5 days 20:45', 'VF', $amourOuf, $truffaut],
            ['+5 days 14:00', 'VF', $robot, $varda],
            ['+5 days 20:30', 'VOSTFR', $dune, $varda],

            ['+6 days 14:00', 'VF', $flow, $truffaut],
            ['+6 days 16:30', 'VF', $monteCristo, $truffaut],
            ['+6 days 20:30', 'VF', $petitTruc, $truffaut],
            ['+6 days 20:00', 'VF', $dune, $varda],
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
