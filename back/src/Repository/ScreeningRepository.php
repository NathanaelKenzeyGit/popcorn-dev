<?php

namespace App\Repository;

use App\Entity\Screening;
use App\Entity\Room;
use Doctrine\Bundle\DoctrineBundle\Repository\ServiceEntityRepository;
use Doctrine\Persistence\ManagerRegistry;

/**
 * @extends ServiceEntityRepository<Screening>
 */
class ScreeningRepository extends ServiceEntityRepository
{
    // ! __construct : indique à Doctrine l'entité que ce dépôt lit en base
    public function __construct(ManagerRegistry $registry)
    {
        parent::__construct($registry, Screening::class);
    }

    // ! findScreeningsOfWeek : les séances des 7 jours à partir de la date, avec film, salle et genres en une requête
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
    // ! findScreeningsInRoomAroundDate : les séances de la salle dans les 24 h autour de la date, pour tester un chevauchement
    /**
     * ? Les séances de la salle qui commencent moins de 24 h avant ou après $start.
     * ? 24 h : aucun film ne dure plus, donc une séance plus éloignée ne peut pas gêner.
     *
     * @return Screening[]
     */
    public function findScreeningsInRoomAroundDate(Room $room, \DateTimeImmutable $start): array
    {
        return $this->createQueryBuilder("s")
            ->join("s.movie", "m")
            ->addSelect("m")
            ->andWhere("s.room = :room")
            ->andWhere("s.startsAt > :before")
            ->andWhere("s.startsAt < :after")
            ->setParameter("room", $room)
            ->setParameter("before", $start->modify("-1 day"))
            ->setParameter("after", $start->modify("+1 day"))
            ->orderBy("s.startsAt", "ASC")
            ->getQuery()
            ->getResult();
    }
}
