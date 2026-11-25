<?php

namespace App\Controller;

use App\Repository\SeanceRepository;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\Routing\Attribute\Route;

class SeanceController extends AbstractController
{
    #[Route('/api/seances', methods: ['GET'])]
    public function semaine(Request $request, SeanceRepository $seanceRepository): JsonResponse
    {
        // ? debut=2026-11-30 ; sans paramètre, la semaine part d'aujourd'hui
        $texte = $request->query->getString('debut', date('Y-m-d'));
        $debut = \DateTimeImmutable::createFromFormat('!Y-m-d', $texte);
        if ($debut === false || $debut->format('Y-m-d') !== $texte) {
            return $this->json(['erreur' => 'Le paramètre debut doit être une date AAAA-MM-JJ.'], 400);
        }

        $donnees = [];
        foreach ($seanceRepository->findSeancesDeLaSemaine($debut) as $seance) {
            $donnees[] = $seance->enTableau();
        }

        return $this->json($donnees);
    }
}
