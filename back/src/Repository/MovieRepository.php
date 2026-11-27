<?php

namespace App\Repository;

use App\Entity\Movie;
use Doctrine\Bundle\DoctrineBundle\Repository\ServiceEntityRepository;
use Doctrine\Persistence\ManagerRegistry;

/**
 * @extends ServiceEntityRepository<Movie>
 */
class MovieRepository extends ServiceEntityRepository
{
    public function __construct(ManagerRegistry $registry)
    {
        parent::__construct($registry, Movie::class);
    }
    /**
     * @return Movie[]
     */
    public function findMoviesNowShowing(): array
    {
        return $this->createQueryBuilder('m')
            ->addSelect('g')
            ->leftJoin('m.genres', 'g')
            ->innerJoin('m.screenings', 's')
            ->andWhere('s.startsAt >= :now')
            ->setParameter('now', new \DateTimeImmutable())
            ->orderBy('m.title', 'ASC')
            ->getQuery()
            ->getResult();
    }
}
