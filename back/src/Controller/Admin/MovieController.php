<?php

namespace App\Controller\Admin;

use App\Controller\ApiController;
use App\Entity\Movie;
use App\Repository\MovieRepository;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Component\HttpFoundation\File\UploadedFile;
use Symfony\Component\HttpFoundation\InputBag;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Security\Http\Attribute\IsGranted;
use Symfony\Component\Validator\Constraints as Assert;
use Symfony\Component\Validator\Validator\ValidatorInterface;

#[Route("/api/admin/movies")]
#[IsGranted("ROLE_MANAGER")]
class MovieController extends ApiController
{
    // ! __construct : reçoit de Symfony les outils du contrôleur (injection de dépendances)
    public function __construct(
        private MovieRepository $movieRepository,
        private ValidatorInterface $validator,
        private EntityManagerInterface $entityManager,
    ) {}

    // ! createMovie : POST /api/admin/movies, le gérant ajoute un film (422 si un champ est refusé)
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

    // ! updateMovie : PUT /api/admin/movies/{id}, enregistre la fiche modifiée du film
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

    // ! deleteMovie : DELETE /api/admin/movies/{id}, supprime le film (409 s'il a encore des séances)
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

    // ! uploadMoviePoster : POST /api/admin/movies/{id}/poster, enregistre l'affiche envoyée pour le film
    // ? multipart/form-data : un fichier ne voyage pas en JSON
    // ? POST et pas PUT : PHP ne lit les fichiers envoyés ($request->files) qu'en POST
    #[Route("/{id}/poster", requirements: ["id" => "\d+"], methods: ["POST"])]
    public function uploadMoviePoster(int $id, Request $request): JsonResponse
    {
        // ? find() rend le film, ou null si aucun id ne correspond
        /** @var Movie|null $movie */
        $movie = $this->movieRepository->find($id);
        if ($movie === null) {
            // ? 404 commun à l'API, écrit dans ApiController
            return $this->createNotFoundResponse("Ce film n'existe pas.");
        }

        // ? Les fichiers arrivent dans $request->files, pas dans getPayload()
        // ? "poster" = le name de l'<input type="file"> du formulaire (et le -F poster= du curl)
        // ? Rend un UploadedFile, ou null si aucun fichier n'a été envoyé
        /** @var UploadedFile|null $file */
        $file = $request->files->get("poster");

        // ? On valide la valeur $file avec une liste de contraintes (pas d'attributs ici : ce n'est pas une entité)
        $violations = $this->validator->validate($file, [
            new Assert\NotNull(message: "Veuillez choisir une image."),
            new Assert\Image(
                // ? Poids et type réel
                maxSize: "2M",
                maxSizeMessage: "Veuillez choisir une image de 2 Mo maximum.",
                mimeTypes: ["image/jpeg", "image/png", "image/webp"],
                mimeTypesMessage: "Veuillez choisir une image JPEG, PNG ou WebP.",
                // ? Largeur en pixels :
                minWidth: 600,
                minWidthMessage: "Veuillez choisir une affiche d'au moins {{ min_width }} px de large.",
                maxWidth: 2000,
                maxWidthMessage: "Veuillez choisir une affiche de {{ max_width }} px de large maximum.",
                // ? Ratio = largeur / hauteur : 0,667 pour le format 2:3, 0,75 pour l'affiche française (120 × 160 cm)
                minRatio: 0.6,
                minRatioMessage: "Veuillez choisir une affiche moins étroite, au format 2:3.",
                maxRatio: 0.75,
                maxRatioMessage: "Veuillez choisir une affiche en portrait, au format 2:3.",
            ),
        ]);

        // ? Une seule erreur à afficher : la première, rangée sous la clé "poster" du formulaire
        if (count($violations) > 0) {
            return $this->json(["errors" => ["poster" => $violations[0]->getMessage()]], 422);
        }

        // ? Le serveur choisit le nom, jamais celui du client (../, espaces, écrasement d'un autre fichier)
        // ? id du film + 12 caractères aléatoires + extension déduite du contenu
        $fileName = $movie->getId() . "-" . bin2hex(random_bytes(6)) . "." . $file->guessExtension();

        // ? kernel.project_dir = le dossier back/ ; public/ est servi tel quel par le serveur web
        $folder = $this->getParameter("kernel.project_dir") . "/public/posters";

        // ? Sort le fichier du dossier temporaire de PHP (effacé en fin de requête) pour le ranger
        $file->move($folder, $fileName);

        $movie->setPoster($fileName);
        $this->entityManager->flush();

        // ? 200 avec le film : le front reçoit tout de suite l'adresse de l'affiche
        return $this->json($movie->toArray());
    }

    // ! fillMovieFromData : recopie les champs du JSON reçu dans le film
    // ? Une valeur absente ou illisible est refusée ensuite par les #[Assert] de Movie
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

    // ! listMovies : GET /api/admin/movies, tous les films pour l'espace du gérant
    // ? Tous les films, même sans séance : un film tout juste créé doit pouvoir être programmé
    // ? (la liste publique /api/movies ne rend que les films à l'affiche)
    // ? Même adresse que createMovie, mais GET : le routeur les distingue par la méthode HTTP
    #[Route("", methods: ["GET"])]
    public function listMovies(): JsonResponse
    {
        // ? findBy([critères], [tri]) : aucun critère, triés par titre de A à Z
        $movies = $this->movieRepository->findBy([], ["title" => "ASC"]);

        // ? Chaque film en tableau, comme dans le MovieController public
        $data = [];
        foreach ($movies as $movie) {
            $data[] = $movie->toArray();
        }

        return $this->json($data);
    }
}
