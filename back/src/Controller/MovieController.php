<?php

namespace App\Controller;

use App\Repository\MovieRepository;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class MovieController extends AbstractController
{
    // ! listMoviesNowShowing : GET /api/movies, les films à l'affiche
    #[Route('/api/movies', methods: ['GET'])]
    public function listMoviesNowShowing(MovieRepository $movieRepository): JsonResponse
    {
        $moviesNowShowing = $movieRepository->findMoviesNowShowing();

        $data = [];
        foreach ($moviesNowShowing as $movie) {
            $data[] = $movie->toArray();
        }
        return $this->json($data);
    }

    // ! showMovieById : GET /api/movies/{id}, la fiche d'un film (404 s'il n'existe pas)
    #[Route('/api/movies/{id}', requirements: ['id' => '\d+'], methods: ['GET'])]
    public function showMovieById(int $id, MovieRepository $movieRepository): JsonResponse
    {
        $movie = $movieRepository->find($id);
        if ($movie === null) {
            return $this->json(['error' => 'Ce film n\'existe pas.'], 404);
        }

        return $this->json($movie->toArray());
    }
}
