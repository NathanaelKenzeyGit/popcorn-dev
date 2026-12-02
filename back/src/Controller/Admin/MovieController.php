<?php

namespace App\Controller\Admin;

use App\Controller\ApiController;
use App\Entity\Movie;
use App\Repository\MovieRepository;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Component\HttpFoundation\InputBag;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Security\Http\Attribute\IsGranted;
use Symfony\Component\Validator\Validator\ValidatorInterface;

#[Route("/api/admin/movies")]
#[IsGranted("ROLE_MANAGER")]
class MovieController extends ApiController
{
    public function __construct(
        private MovieRepository $movieRepository,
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

    // ? PUT /api/admin/movies/{id} : le gérant corrige la fiche d'un film
    #[Route("/{id}", requirements: ["id" => "\d+"], methods: ["PUT"])]
    public function updateMovie(int $id, Request $request): JsonResponse
    {
        // ? find() rend le film, ou null si aucun id ne correspond
        /** @var Movie|null $movie */
        $movie = $this->movieRepository->find($id);
        if ($movie === null) {
            // ? 404 commun à l'API, écrit dans ApiController
            return $this->createNotFoundResponse("Ce film n'existe pas.");
        }

        // ? Les nouvelles valeurs du JSON écrasent les anciennes, dans le même objet (même id)
        $this->fillMovieFromData($movie, $request->getPayload());

        // ? Les règles écrites dans Movie (#[Assert\...]) : 422 si l'une n'est pas respectée
        $violations = $this->validator->validate($movie);
        $rejection = $this->rejectIfEntityInvalid($violations);
        if ($rejection !== null) {
            return $rejection;
        }

        // ? Pas de persist : Doctrine suit déjà ce film depuis find() ; flush envoie l'UPDATE
        $this->entityManager->flush();

        // ? 200 par défaut : modification réussie, le film à jour en retour
        return $this->json($movie->toArray());
    }

    // ? DELETE /api/admin/movies/{id} : le gérant retire un film du catalogue
    #[Route("/{id}", requirements: ["id" => "\d+"], methods: ["DELETE"])]
    public function deleteMovie(int $id): Response
    {
        // ? find() rend le film, ou null si aucun id ne correspond
        /** @var Movie|null $movie */
        $movie = $this->movieRepository->find($id);
        if ($movie === null) {
            // ? 404 commun à l'API, écrit dans ApiController
            return $this->createNotFoundResponse("Ce film n'existe pas.");
        }

        // ? Un film programmé ne disparaît pas : ses séances sont publiques (409 Conflict)
        if ($movie->getScreenings()->count() > 0) {
            return $this->json(["error" => "Ce film a encore des séances. Veuillez d'abord les supprimer."], 409);
        }

        // ? remove : Doctrine le marque « à supprimer » ; flush : le DELETE part en base
        // ? Les envies qui le visent partent avec lui (ON DELETE CASCADE sur wish.movie_id)
        $this->entityManager->remove($movie);
        $this->entityManager->flush();

        // ? 204 No Content : supprimé, rien à renvoyer
        return new Response(null, 204);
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
