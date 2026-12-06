<?php

namespace App\Controller;

use App\Repository\ScreeningRepository;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class ScreeningController extends AbstractController
{
    // ! listScreeningsOfWeek : GET /api/screenings, les séances des 7 jours à partir d'aujourd'hui
    #[Route('/api/screenings', methods: ['GET'])]
    public function listScreeningsOfWeek(ScreeningRepository $screeningRepository): JsonResponse
    {
        $start = new \DateTimeImmutable("today");

        $data = [];
        foreach ($screeningRepository->findScreeningsOfWeek($start) as $screening) {
            $data[] = $screening->toArray();
        }

        return $this->json($data);
    }
}
