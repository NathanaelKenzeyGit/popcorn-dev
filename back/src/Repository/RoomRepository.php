<?php

namespace App\Repository;

use App\Entity\Room;
use Doctrine\Bundle\DoctrineBundle\Repository\ServiceEntityRepository;
use Doctrine\Persistence\ManagerRegistry;

/**
 * @extends ServiceEntityRepository<Room>
 */
class RoomRepository extends ServiceEntityRepository
{
    // ! __construct : indique à Doctrine l'entité que ce dépôt lit en base
    public function __construct(ManagerRegistry $registry)
    {
        parent::__construct($registry, Room::class);
    }

}
