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
    // ! __construct : indique à Doctrine l'entité que ce dépôt lit en base
    public function __construct(ManagerRegistry $registry)
    {
        parent::__construct($registry, Movie::class);
    }
    // ! findMoviesNowShowing : les films à l'affiche (ceux qui ont au moins une séance à venir), avec leurs genres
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
