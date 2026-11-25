<?php

namespace App\Repository;

use App\Entity\Seance;
use Doctrine\Bundle\DoctrineBundle\Repository\ServiceEntityRepository;
use Doctrine\Persistence\ManagerRegistry;

/**
 * @extends ServiceEntityRepository<Seance>
 */
class SeanceRepository extends ServiceEntityRepository
{
    public function __construct(ManagerRegistry $registry)
    {
        parent::__construct($registry, Seance::class);
    }

    public function  findSeancesDeLaSemaine(\DateTimeImmutable $debut): array
    {
        return $this->createQueryBuilder('s')
            ->addSelect('f', 'sa', 'g')
            ->join('s.film', 'f')
            ->join('s.salle', 'sa')
            ->leftJoin('f.genres', 'g')
            ->andWhere('s.dateHeureDebut >= :debut')
            ->andWhere('s.dateHeureDebut < :fin')
            ->setParameter('debut', $debut)
            ->setParameter('fin', $debut->modify('+7 days'))
            ->orderBy('s.dateHeureDebut', 'ASC')
            ->getQuery()
            ->getResult();
    }
}
