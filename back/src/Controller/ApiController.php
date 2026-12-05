<?php

namespace App\Controller;

use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Validator\ConstraintViolationListInterface;

// ? Classe parente de tous les contrôleurs de l'API : la forme des réponses d'erreur est écrite une seule fois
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
}
