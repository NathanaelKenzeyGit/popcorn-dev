<?php

namespace App\Controller\Admin;

use App\Controller\ApiController;
use App\Repository\MovieRepository;
use App\Repository\RoomRepository;
use App\Repository\ScreeningRepository;
use App\Service\RoomSchedule;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Security\Http\Attribute\IsGranted;
use Symfony\Component\Validator\Validator\ValidatorInterface;
use App\Entity\Screening;
use Symfony\Component\HttpFoundation\InputBag;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Response;

#[Route("/api/admin/screenings")]
#[IsGranted("ROLE_MANAGER")]
class ScreeningController extends ApiController
{
    // ! __construct : reçoit de Symfony les outils du contrôleur (injection de dépendances)
    public function __construct(
        private ScreeningRepository $screeningRepository,
        private MovieRepository $movieRepository,
        private RoomRepository $roomRepository,
        private RoomSchedule $roomSchedule,
        private ValidatorInterface $validator,
        private EntityManagerInterface $entityManager
    ) {}

    // ! createScreening : POST /api/admin/screenings, programme une séance (422 si invalide ou si la salle est prise)
    // ? POST /api/admin/screenings : le gérant programme une séance
    #[Route("", methods: ["POST"])]
    public function createScreening(Request $request): JsonResponse
    {
        // ? Une séance vide, remplie avec le JSON reçu (date, version, film, salle)
        $screening = new Screening();
        $this->fillScreeningFromData($screening, $request->getPayload());

        // ? Les règles écrites dans Screening (#[Assert\...]) : 422 si l'une n'est pas respectée
        $violations = $this->validator->validate($screening);
        $rejection = $this->rejectIfEntityInvalid($violations);
        if ($rejection !== null) {
            return $rejection;
        }
        // ? La salle doit être libre à cet horaire (ménage de 15 min compris)
        $rejection = $this->rejectIfScreeningOverlaps($screening);
        if ($rejection !== null) {
            return $rejection;
        }
        // ? persist : Doctrine la prend en charge ; flush : l'INSERT part en base et la séance reçoit son id
        $this->entityManager->persist($screening);
        $this->entityManager->flush();

        // ? 201 Created : la ressource a été créée
        return $this->json($screening->toArray(), 201);
    }

    // ! deleteScreening : DELETE /api/admin/screenings/{id}, retire la séance du programme
    // ? DELETE /api/admin/screenings/{id} : le gérant retire une séance du programme
    #[Route("/{id}", requirements: ["id" => "\d+"], methods: ["DELETE"])]
    public function deleteScreening(int $id): Response
    {
        // ? find() rend la séance, ou null si aucun id ne correspond
        $screening = $this->screeningRepository->find($id);
        if ($screening === null) {
            return $this->createNotFoundResponse("Cette séance n'existe pas.");
        }

        // ? remove : Doctrine la marque « à supprimer » ; flush : le DELETE part en base
        $this->entityManager->remove($screening);
        $this->entityManager->flush();

        // ? 204 No Content : supprimée, rien à renvoyer
        return new Response(null, 204);
    }

    // ! updateScreening : PUT /api/admin/screenings/{id}, enregistre la séance modifiée
    // ? PUT /api/admin/screenings/{id} : le gérant corrige une séance (heure, salle, film, version)
    #[Route("/{id}", requirements: ["id" => "\d+"], methods: ["PUT"])]
    public function updateScreening(int $id, Request $request): JsonResponse
    {
        // ? find() rend la séance, ou null si aucun id ne correspond
        $screening = $this->screeningRepository->find($id);
        if ($screening === null) {
            // ? 404 commun à l'API, écrit dans ApiController
            return $this->createNotFoundResponse("Cette séance n'existe pas.");
        }

        // ? Les nouvelles valeurs du JSON écrasent les anciennes, dans le même objet (même id)
        $this->fillScreeningFromData($screening, $request->getPayload());

        // ? Les règles écrites dans Screening (#[Assert\...]) : 422 si l'une n'est pas respectée
        $violations = $this->validator->validate($screening);
        $rejection = $this->rejectIfEntityInvalid($violations);
        if ($rejection !== null) {
            return $rejection;
        }

        // ? La salle doit être libre au nouvel horaire ; la séance ne se bloque pas elle-même (RoomSchedule l'ignore)
        $rejection = $this->rejectIfScreeningOverlaps($screening);
        if ($rejection !== null) {
            return $rejection;
        }

        // ? Pas de persist : Doctrine suit déjà cette séance depuis find() ; flush envoie l'UPDATE
        $this->entityManager->flush();

        // ? 200 par défaut : modification réussie, la séance à jour en retour
        return $this->json($screening->toArray());
    }

    // ! fillScreeningFromData : recopie les champs du JSON reçu dans la séance
    // ? Recopie le JSON reçu dans la séance
    // ? Une valeur absente ou illisible devient null : ce sont les #[Assert] de Screening qui la refusent (422)

    private function fillScreeningFromData(Screening $screening, InputBag $payload): void
    {
        // ? JSON n'a pas de type date : elle arrive en texte, "2026-12-05T20:30"
        $text = $payload->getString("startsAt");
        // ? ! remet les secondes à zéro ; \T est la lettre T entre la date et l'heure
        $startsAt = \DateTimeImmutable::createFromFormat("!Y-m-d\TH:i", $text);
        // ? Texte illisible (false) ou date impossible (30 février glissé au 2 mars) : relue, elle ne redonne pas le texte reçu
        if ($startsAt === false || $startsAt->format("Y-m-d\TH:i") !== $text) {
            $startsAt = null;
        }
        $screening->setStartsAt($startsAt);

        // ? "VF" ou "VOSTFR" ; tout autre texte est refusé par Assert\Choice
        $screening->setVersion($payload->getString("version"));

        // ? find() rend null si l'id n'existe pas (0 quand le champ manque) : Assert\NotNull le refuse
        $screening->setMovie($this->movieRepository->find($payload->getInt("movieId")));
        $screening->setRoom($this->roomRepository->find($payload->getInt("roomId")));
    }
    // ! rejectIfScreeningOverlaps : vérifie que la salle est libre (null si oui, sinon 422 avec la séance qui bloque)
    // ? La salle doit être libre : rend null si oui, sinon la réponse 422 avec la séance qui bloque
    // ? Appelée après la validation : la salle et la date existent forcément ici
    private function rejectIfScreeningOverlaps(Screening $screening): ?JsonResponse
    {
        // ? Seules les séances de la même salle, à moins de 24 h, peuvent chevaucher (méthode du dépôt, pas 4)
        $screeningsAround = $this->screeningRepository->findScreeningsInRoomAroundDate($screening->getRoom(), $screening->getStartsAt());
        // ? La règle de chevauchement vit dans le service (pas 2), testée par PHPUnit
        $blocking = $this->roomSchedule->findOverlappingScreening($screening, $screeningsAround);
        if ($blocking === null) {
            return null;
        }

        // ? Même forme que la validation : React affiche le message sous le champ de date
        return $this->json(["errors" => ["startsAt" => $this->roomSchedule->buildOverlapMessage($blocking)]], 422);
    }
}
