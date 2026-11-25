<?php

namespace App\Controller;

use App\Repository\FilmRepository;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class FilmController extends AbstractController
{
    #[Route('/api/films/{id}', requirements: ['id' => '\d+'], methods: ['GET'])]
    public function fiche(int $id, FilmRepository $filmRepository): JsonResponse
    {
        $film = $filmRepository->find($id);
        if ($film === null) {
            return $this->json(['erreur' => 'Ce film n\'existe pas.'], 404);
        }

        return $this->json($film->enTableau());
    }
}
