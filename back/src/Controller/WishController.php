<?php

namespace App\Controller;

use App\Repository\MovieRepository;
use App\Repository\WishRepository;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Security\Http\Attribute\CurrentUser;
use Symfony\Component\Security\Http\Attribute\IsGranted;
use App\Entity\User;
use App\Entity\Wish;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Response;

#[Route('/api/wishes')]
#[IsGranted('ROLE_USER')]
final class WishController extends ApiController
{
    // ! __construct : reçoit de Symfony les outils du contrôleur (injection de dépendances)
    public function __construct(
        private EntityManagerInterface $entityManager,
        private MovieRepository $movieRepository,
        private WishRepository $wishRepository,
    ) {}

    // ! addWish : POST /api/wishes/{movieId}, ajoute le film aux envies du membre (201, ou 200 s'il y est déjà)
    // ! Le membre vient de la session (#[CurrentUser]), jamais de la requête : il ne touche que ses envies
    #[Route('/{movieId}', requirements: ['movieId' => '\d+'], methods: ['POST'])]
    public function addWish(int $movieId, #[CurrentUser] User $user): JsonResponse
    {
        // ? Je recupere l'id à partir de l'id reçu en adresse
        $movie = $this->movieRepository->find($movieId);
        // ? Film introuvable : 404
        if ($movie === null) {
            return $this->createNotFoundResponse("Ce film n'existe pas.");
        }
        // ? Je cherche une ENVIE de ce MEMBRE pour ce FILM 
        $existingWish = $this->wishRepository->findOneBy([
            "user" => $user,
            "movie" => $movie,
        ]);
        // ? Previens d'un double clique d'un utilisateur 
        if ($existingWish !== null) {
            return $this->json(["movieId" => $movie->getId()]);
        }
        // ? Je remplis mon objet apres mes verifications
        $wish = new Wish();
        $wish->setUser($user);
        $wish->setMovie($movie);
        $wish->setAddedAt(new \DateTimeImmutable());
        // ? Je prepare et j'execute ma requete
        $this->entityManager->persist($wish);
        $this->entityManager->flush();
        // ? Je renvoie une 201 , symfony renvoie 200 par defaut
        return $this->json(["movieId" => $movie->getId()], 201);
    }
    // ! removeWish : DELETE /api/wishes/{movieId}, retire le film des envies du membre (204)
    #[Route('/{movieId}', requirements: ['movieId' => '\d+'], methods: ['DELETE'])]
    public function removeWish(int $movieId, #[CurrentUser] User $user): Response
    {

        // ? Je recupere l'id à partir de l'id reçu en adresse
        $movie = $this->movieRepository->find($movieId);
        // ? Film introuvable : 404
        if ($movie === null) {
            return $this->createNotFoundResponse("Ce film n'existe pas.");
        }
        $wish = $this->wishRepository->findOneBy([
            "user" => $user,
            "movie" => $movie,
        ]);
        // ? Si elle existe je la supprime
        // ? Pas de persist : l'objet sort de findOneBy, Doctrine le suit déjà
        if ($wish !== null) {
            $this->entityManager->remove($wish);
            $this->entityManager->flush();
        }
        // ? 204 n'a pas de corpds
        return new Response(null, 204);
    }

    // ! GET /api/wishes : la liste des envies du membre connecté
    #[Route('', methods: ['GET'])]
    public function listWishes(#[CurrentUser] User $user): JsonResponse
    {
        $wishesOfUser = $this->wishRepository->findBy(["user" => $user], ["addedAt" => "DESC"]);
        // ? Je renvoie les films, pas les envies : le front réutilise le type Movie et MovieCard
        $data = [];
        foreach ($wishesOfUser as $wish) {
            $data[] = $wish->getMovie()->toArray();
        }
        // ? Aucune envie : [] avec un 200, ce n'est pas une erreur
        return $this->json($data);
    }
}
