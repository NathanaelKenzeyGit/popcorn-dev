<?php

namespace App\DataFixtures;

use App\Entity\Avis;
use App\Entity\Film;
use App\Entity\Genre;
use App\Entity\Salle;
use App\Entity\Seance;
use App\Entity\Tarif;
use App\Entity\Utilisateur;
use Doctrine\Bundle\FixturesBundle\Fixture;
use Doctrine\Persistence\ObjectManager;
use Symfony\Component\PasswordHasher\Hasher\UserPasswordHasherInterface;

class AppFixtures extends Fixture
{
    public function __construct(private UserPasswordHasherInterface $hacheur) {}

    public function load(ObjectManager $manager): void
    {
        // ? Les genres
        $drame = (new Genre())->setLibelle('Drame');
        $fantastique = (new Genre())->setLibelle('Fantastique');
        $manager->persist($drame);
        $manager->persist($fantastique);

        // ? Les salles
        $truffaut = (new Salle())->setNom('Truffaut')->setCapacite(125);
        $tati = (new Salle())->setNom('Tati')->setCapacite(60);
        $manager->persist($truffaut);
        $manager->persist($tati);

        // ? Les tarifs
        $plein = (new Tarif())->setLibelle('Plein tarif')->setPrix('9.50');
        $reduit = (new Tarif())
            ->setLibelle('Tarif réduit')
            ->setPrix('7.00')
            ->setConditions("Étudiants, demandeurs d'emploi, plus de 65 ans, sur justificatif");
        $enfant = (new Tarif())->setLibelle('Moins de 14 ans')->setPrix('5.00');
        $manager->persist($plein);
        $manager->persist($reduit);
        $manager->persist($enfant);

        // ?  Les films
        $anatomie = (new Film())
            ->setTitre("Anatomie d'une chute")
            ->setSynopsis('Sandra, écrivaine, est accusée après la mort de son mari. Le procès dissèque leur couple.')
            ->setDuree(151)
            ->setDateSortie(new \DateTimeImmutable('2023-08-23'))
            ->setRealisateur('Justine Triet')
            ->addGenre($drame);
        $regne = (new Film())
            ->setTitre('Le Règne animal')
            ->setSynopsis('Dans un monde où certains humains se transforment en animaux, François part dans le Sud-Ouest avec son fils.')
            ->setDuree(127)
            ->setDateSortie(new \DateTimeImmutable('2023-10-04'))
            ->setRealisateur('Thomas Cailley')
            ->addGenre($fantastique)
            ->addGenre($drame);
        $perfect = (new Film())
            ->setTitre('Perfect Days')
            ->setSynopsis('Hirayama nettoie les toilettes publiques de Tokyo. Des rencontres laissent deviner son passé.')
            ->setDuree(123)
            ->setDateSortie(new \DateTimeImmutable('2023-11-29'))
            ->setRealisateur('Wim Wenders')
            ->addGenre($drame);
        $manager->persist($anatomie);
        $manager->persist($regne);
        $manager->persist($perfect);

        // ? Les séances : date, version, film, salle
        $programme = [
            ['2026-11-30 18:00', 'VF', $regne, $truffaut],
            ['2026-11-30 20:30', 'VF', $anatomie, $truffaut],
            ['2026-12-01 20:45', 'VOSTFR', $perfect, $tati],
            ['2026-12-02 14:00', 'VF', $regne, $tati],
            ['2026-12-04 20:30', 'VF', $anatomie, $truffaut],
            ['2026-12-05 18:00', 'VOSTFR', $perfect, $truffaut],
            ['2026-12-06 16:00', 'VF', $regne, $tati],
        ];
        foreach ($programme as [$date, $version, $film, $salle]) {
            $seance = (new Seance())
                ->setDateHeureDebut(new \DateTimeImmutable($date))
                ->setVersion($version)
                ->setFilm($film)
                ->setSalle($salle);
            $manager->persist($seance);
        }

        // ? Les comptes : un gérant, un membre
        $gerant = (new Utilisateur())
            ->setEmail('gerant@popcorn.test')
            ->setPseudo('Gérant')
            ->setRoles(['ROLE_GERANT'])
            ->setDateInscription(new \DateTimeImmutable());
        $gerant->setPassword($this->hacheur->hashPassword($gerant, 'popcorn-gerant'));
        $manager->persist($gerant);

        $membre = (new Utilisateur())
            ->setEmail('membre@popcorn.test')
            ->setPseudo('Camille')
            ->setDateInscription(new \DateTimeImmutable());
        $membre->setPassword($this->hacheur->hashPassword($membre, 'popcorn-membre'));
        $manager->persist($membre);

        //  ? Les avis : un avec commentaire, un sans
        $avis1 = (new Avis())
            ->setNote(5)
            ->setCommentaire('Un procès qui tient en haleine jusqu\'au bout.')
            ->setDatePublication(new \DateTimeImmutable('2026-11-20 21:15'))
            ->setFilm($anatomie)
            ->setAuteur($membre);
        $avis2 = (new Avis())
            ->setNote(4)
            ->setDatePublication(new \DateTimeImmutable('2026-11-22 10:05'))
            ->setFilm($perfect)
            ->setAuteur($membre);
        $manager->persist($avis1);
        $manager->persist($avis2);

        //  ? Un seul envoi à la base
        $manager->flush();
    }
}
