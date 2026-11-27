<?php

namespace App\Repository;

use App\Entity\Screening;
use Doctrine\Bundle\DoctrineBundle\Repository\ServiceEntityRepository;
use Doctrine\Persistence\ManagerRegistry;

/**
 * @extends ServiceEntityRepository<Screening>
 */
class ScreeningRepository extends ServiceEntityRepository
{
    public function __construct(ManagerRegistry $registry)
    {
        parent::__construct($registry, Screening::class);
    }

    public function findScreeningsOfWeek(\DateTimeImmutable $start): array
    {
        return $this->createQueryBuilder('s')
            ->addSelect('m', 'r', 'g')
            ->join('s.movie', 'm')
            ->join('s.room', 'r')
            ->leftJoin('m.genres', 'g')
            ->andWhere('s.startsAt >= :start')
            ->andWhere('s.startsAt < :end')
            ->setParameter('start', $start)
            ->setParameter('end', $start->modify('+7 days'))
            ->orderBy('s.startsAt', 'ASC')
            ->getQuery()
            ->getResult();
    }
}
