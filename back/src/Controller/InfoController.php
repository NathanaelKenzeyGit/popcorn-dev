<?php

namespace App\Controller;

use App\Repository\RateRepository;
use App\Repository\RoomRepository;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class InfoController extends AbstractController
{
    // ! listRooms : GET /api/rooms, la liste des salles
    #[Route('/api/rooms', methods: ["GET"])]
    public function listRooms(RoomRepository $roomRepository): JsonResponse
    {
        $rooms = $roomRepository->findBy([], ["name" => "ASC"]);

        $data = [];
        foreach ($rooms as $room) {
            $data[] = $room->toArray();
        }
        return $this->json($data);
    }
    // ! listRates : GET /api/rates, la liste des tarifs
    #[Route('/api/rates', methods: ["GET"])]
    public function listRates(RateRepository $rateRepository): JsonResponse
    {
        $rates = $rateRepository->findBy([], ["price" => "DESC"]);
        $data = [];
        foreach ($rates as $rate) {
            $data[] = $rate->toArray();
        }
        return $this->json($data);
    }
}
