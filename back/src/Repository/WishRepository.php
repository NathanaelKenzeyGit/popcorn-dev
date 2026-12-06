<?php

namespace App\Repository;

use App\Entity\Wish;
use Doctrine\Bundle\DoctrineBundle\Repository\ServiceEntityRepository;
use Doctrine\Persistence\ManagerRegistry;

/**
 * @extends ServiceEntityRepository<Wish>
 */
class WishRepository extends ServiceEntityRepository
{
    // ! __construct : indique à Doctrine l'entité que ce dépôt lit en base
    public function __construct(ManagerRegistry $registry)
    {
        parent::__construct($registry, Wish::class);
    }
}
