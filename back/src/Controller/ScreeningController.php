<?php

namespace App\Controller;

use App\Repository\ScreeningRepository;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\Routing\Attribute\Route;

class ScreeningController extends AbstractController
{
    // ! listScreeningsOfWeek : GET /api/screenings?start=, les séances des 7 jours à partir de la date (400 si la date est mal écrite)
    #[Route('/api/screenings', methods: ['GET'])]
    public function listScreeningsOfWeek(Request $request, ScreeningRepository $screeningRepository): JsonResponse
    {
        // ? start=2026-11-30 ; sans paramètre, la semaine part d'aujourd'hui
        $text = $request->query->getString('start', date('Y-m-d'));
        $start = \DateTimeImmutable::createFromFormat('!Y-m-d', $text);
        if ($start === false || $start->format('Y-m-d') !== $text) {
            return $this->json(['error' => 'Le paramètre start doit être une date AAAA-MM-JJ.'], 400);
        }

        $data = [];
        foreach ($screeningRepository->findScreeningsOfWeek($start) as $screening) {
            $data[] = $screening->toArray();
        }

        return $this->json($data);
    }
}
