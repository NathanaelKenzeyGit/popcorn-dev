<?php

namespace App\Controller;

use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Validator\ConstraintViolationListInterface;

// ? Classe parente des contrôleurs qui renvoient des erreurs (422, 404) : leur forme est écrite une seule fois
// ? abstract : elle ne s'instancie pas, elle sert seulement à être étendue
abstract class ApiController extends AbstractController
{
    // ! rejectIfEntityInvalid : transforme les erreurs de validation en réponse 422 (null si tout est valide)
    // ? Reçoit la liste des erreurs que validate() a produite dans le contrôleur enfant
    // ? Rend null si l'entité est valide, sinon la réponse 422 à renvoyer telle quelle
    protected function rejectIfEntityInvalid(ConstraintViolationListInterface $violations): ?JsonResponse
    {
        // ? Aucune violation : rien à refuser, le contrôleur continue
        if (count($violations) === 0) {
            return null;
        }

        // ? Un seul message par champ : ??= garde le premier et ignore les suivants
        $errors = [];
        foreach ($violations as $violation) {
            $errors[$violation->getPropertyPath()] ??= $violation->getMessage();
        }

        // ? Même forme que l'inscription : {"errors": {"champ": "Veuillez …"}}
        return $this->json(["errors" => $errors], 422);
    }

    // ! createNotFoundResponse : la réponse 404 avec son message d'erreur
    protected function createNotFoundResponse(string $message): JsonResponse
    {
        return $this->json(["error" => $message], 404);
    }

    // ! parseDate : lit une date reçue en texte dans le JSON, ou rend null si elle est illisible ou impossible
    // ? JSON n'a pas de type date : elle arrive en texte, "2026-12-17" ou "2026-12-05T20:30"
    // ? null est ensuite refusé par les #[Assert] de l'entité (422, avec son message)
    protected function parseDate(string $receivedDate, string $format): ?\DateTimeImmutable
    {
        // ? ! remet à zéro ce que le format ne donne pas : sans lui, une date seule ("Y-m-d") prendrait l'heure actuelle
        $date = \DateTimeImmutable::createFromFormat("!" . $format, $receivedDate);

        // ? Texte illisible (false) ou date impossible (30 février glissé au 2 mars) : relue, elle ne redonne pas le texte reçu
        if ($date === false || $date->format($format) !== $receivedDate) {
            return null;
        }

        return $date;
    }
}
