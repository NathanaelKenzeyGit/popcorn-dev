<?php

namespace App\Controller\Admin;

use App\Controller\ApiController;
use App\Entity\Movie;
use App\Repository\MovieRepository;
use App\Repository\WishRepository;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Component\HttpFoundation\InputBag;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Security\Http\Attribute\IsGranted;
use Symfony\Component\Validator\Validator\ValidatorInterface;

#[Route("/api/admin/movies")]
#[IsGranted("ROLE_MANAGER")]
class MovieController extends ApiController
{
    public function __construct(
        private MovieRepository $movieRepository,
        private WishRepository $wishRepository,
        private ValidatorInterface $validator,
        private EntityManagerInterface $entityManager,
    ) {}

    #[Route("", methods: ["POST"])]
    public function createMovie(Request $request): JsonResponse
    {
        $movie = new Movie();

        $this->fillMovieFromData($movie, $request->getPayload());

        // ? Les règles écrites dans Movie (#[Assert\...]) : 422 si l'une n'est pas respectée
        $violations = $this->validator->validate($movie);
        $rejection = $this->rejectIfEntityInvalid($violations);
        if ($rejection !== null) {
            return $rejection;
        }
        $this->entityManager->persist($movie);
        $this->entityManager->flush();

        return $this->json($movie->toArray(), 201);
    }


    // ? Recopie le JSON reçu dans le film ; une valeur absente ou illisible est refusée ensuite par les #[Assert] de Movie
    private function fillMovieFromData(Movie $movie, InputBag $payload): void
    {
        $movie->setTitle($payload->getString("title"));
        $movie->setSynopsis($payload->getString("synopsis"));
        $movie->setDirector($payload->getString("director"));
        // ? Assert\Range de Movie refuse hors de 30 à 600 (0 si le champ manque)
        $movie->setDuration($payload->getInt("duration"));

        // ? JSON n'a pas de type date : elle arrive en texte, "2026-12-17"
        $text = $payload->getString("releaseDate");
        // ? ! met l'heure à 00:00:00 ; date seule, sans heure
        $releaseDate = \DateTimeImmutable::createFromFormat("!Y-m-d", $text);
        // ? Texte illisible (false) ou date impossible (30 février) : relue, elle ne redonne pas le texte reçu
        if ($releaseDate === false || $releaseDate->format("Y-m-d") !== $text) {
            $releaseDate = null;
        }
        $movie->setReleaseDate($releaseDate);
    }
}
