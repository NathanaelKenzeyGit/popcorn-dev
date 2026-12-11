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
            ->setSynopsis("Quand Samuel est retrouvé mort au pied de leur chalet isolé, près de Grenoble, sa femme Sandra, romancière allemande, finit sur le banc des accusés. C'est leur fils Daniel, 11 ans, malvoyant, qui l'a découvert dans la neige, sous la fenêtre du grenier, en rentrant de promenade avec son chien guide, Snoop. Reste à savoir si sa chute est un accident, un suicide ou un meurtre. Au procès, la vie du couple est disséquée, et Daniel est le seul témoin.")
            ->setDuration(151)
            ->setReleaseDate(new \DateTimeImmutable('2023-08-23'))
            ->setDirector('Justine Triet')
            ->addGenre($drama);
        $regne = (new Movie())
            ->setTitle('Le Règne animal')
            ->setSynopsis("Dans un monde où certains humains se transforment peu à peu en animaux, François fait tout pour sauver sa femme Lana, touchée par ce mal mystérieux. Quand elle est envoyée dans un centre spécialisé du Sud-Ouest, il s'installe dans la région avec leur fils Émile, 16 ans, pour rester près d'elle. Mais des créatures disparaissent dans la forêt des Landes, et François entraîne Émile dans une quête qui va changer leur vie.")
            ->setDuration(127)
            ->setReleaseDate(new \DateTimeImmutable('2023-10-04'))
            ->setDirector('Thomas Cailley')
            ->addGenre($fantasy)
            ->addGenre($drama);
        $perfect = (new Movie())
            ->setTitle('Perfect Days')
            ->setSynopsis("À Tokyo, Hirayama entretient les toilettes publiques du quartier de Shibuya, et des rencontres inattendues viennent bousculer sa vie solitaire et réglée. Quinquagénaire taciturne et cultivé, il fait son travail avec soin et suit chaque jour la même routine. Le reste du temps, il écoute de vieilles cassettes de rock, lit, soigne ses plantes et photographie la lumière à travers les arbres. Peu à peu, ces rencontres laissent deviner son passé.")
            ->setDuration(123)
            ->setReleaseDate(new \DateTimeImmutable('2023-11-29'))
            ->setDirector('Wim Wenders')
            ->addGenre($drama);
        $dune = (new Movie())
            ->setTitle('Dune : Deuxième partie')
            ->setSynopsis("Sur la planète désertique Arrakis, Paul Atréides s'unit à Chani et aux Fremen pour mener la révolte contre ceux qui ont détruit sa famille. Héritier d'une maison noble trahie par les Harkonnen avec la complicité de l'Empereur, il a survécu avec sa mère, dame Jessica. Certains Fremen voient en lui le messie annoncé par une prophétie, mais Chani n'y croit pas. Hanté par des visions d'un avenir terrible, Paul doit choisir entre l'amour de sa vie et le destin de l'univers.")
            ->setDuration(166)
            ->setReleaseDate(new \DateTimeImmutable('2024-02-28'))
            ->setDirector('Denis Villeneuve')
            ->addGenre($scienceFiction);
        $monteCristo = (new Movie())
            ->setTitle('Le Comte de Monte-Cristo')
            ->setSynopsis("Victime d'un complot et enfermé sans procès au château d'If, Edmond Dantès revient des années plus tard pour se venger de ceux qui l'ont trahi. À Marseille, en 1815, ce jeune marin promis au grade de capitaine est arrêté le jour de son mariage avec Mercédès, accusé à tort de bonapartisme par des hommes jaloux ou ambitieux. En prison, son compagnon de cellule, l'abbé Faria, l'instruit et lui révèle où se cache un trésor. Évadé et devenu immensément riche, il réapparaît sous l'identité du comte de Monte-Cristo.")
            ->setDuration(178)
            ->setReleaseDate(new \DateTimeImmutable('2024-06-28'))
            ->setDirector('Alexandre de La Patellière, Matthieu Delaporte')
            ->addGenre($adventure);
        $souleymane = (new Movie())
            ->setTitle("L'Histoire de Souleymane")
            ->setSynopsis("À Paris, Souleymane, jeune Guinéen livreur à vélo, a deux jours pour préparer l'entretien de sa demande d'asile, qui décidera s'il obtient des papiers. Le film suit ces 48 heures, pendant lesquelles il roule avec un compte loué à un autre livreur. Il doit à la fois gagner de quoi manger, trouver chaque soir une place pour dormir et répéter l'histoire qu'il racontera à l'entretien.")
            ->setDuration(93)
            ->setReleaseDate(new \DateTimeImmutable('2024-10-09'))
            ->setDirector('Boris Lojkine')
            ->addGenre($drama);
        $flow = (new Movie())
            ->setTitle('Flow')
            ->setSynopsis("Quand la montée des eaux engloutit sa maison, un petit chat noir solitaire trouve refuge sur un bateau à voile avec d'autres animaux. Dans un monde où les humains semblent avoir disparu, il partage l'embarcation avec un capybara, puis un lémurien, un labrador et un grand oiseau, le messager sagittaire. Pour le chat, s'entendre avec ces compagnons est un défi plus grand que vaincre sa peur de l'eau. Ensemble, ils doivent apprendre à s'entraider pour survivre.")
            ->setDuration(85)
            ->setReleaseDate(new \DateTimeImmutable('2024-10-30'))
            ->setDirector('Gints Zilbalodis')
            ->addGenre($animation)
            ->addGenre($adventure);
        $robot = (new Movie())
            ->setTitle('Le Robot sauvage')
            ->setSynopsis("Échouée sur une île sauvage après un naufrage, Roz, robot de service, doit apprendre à survivre et se retrouve à élever un oison orphelin. Sur cette île sans humains, l'unité ROZZUM 7134 s'active au milieu d'une nature hostile et d'animaux qui se méfient d'elle. Il lui faut gagner leur confiance et veiller sur l'oison, qu'elle appelle Joli-Bec. Ce rôle de mère, elle le prend très à cœur.")
            ->setDuration(102)
            ->setReleaseDate(new \DateTimeImmutable('2024-10-09'))
            ->setDirector('Chris Sanders')
            ->addGenre($animation);
        $petitTruc = (new Movie())
            ->setTitle("Un p'tit truc en plus")
            ->setSynopsis("En fuite après le braquage d'une bijouterie, Paulo et son père se cachent dans une colonie de vacances pour jeunes adultes en situation de handicap. Le fils se fait passer pour un pensionnaire, et le père, dit La Fraise, pour son éducateur spécialisé, le temps d'un séjour dans un gîte du Vercors. Paulo doit tenir son rôle, mais deux pensionnaires le démasquent très vite. C'est le début des ennuis, et d'une belle histoire d'amitié.")
            ->setDuration(99)
            ->setReleaseDate(new \DateTimeImmutable('2024-05-01'))
            ->setDirector('Artus')
            ->addGenre($comedy);
        $amourOuf = (new Movie())
            ->setTitle("L'Amour ouf")
            ->setSynopsis("Dans les années 1980, Jackie, lycéenne rebelle, et Clotaire, fils de docker, tombent amoureux, mais la violence et la prison vont les séparer pour longtemps. Jackie, 15 ans, a perdu sa mère, vit avec son père et vient d'arriver dans un nouveau lycée. Clotaire, 17 ans, a quitté l'école et traîne dans les rues avec son frère et ses amis, entre petits larcins et bagarres. Il remarque Jackie, la seule à répondre à ses provocations, et multiplie les coups d'éclat pour la séduire.")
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
