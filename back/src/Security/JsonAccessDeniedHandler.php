<?php

namespace App\Security;

use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Security\Core\Exception\AccessDeniedException;
use Symfony\Component\Security\Http\Authorization\AccessDeniedHandlerInterface;

// ? Appelé quand une personne connectée n'a pas le droit : 403 en JSON.
class JsonAccessDeniedHandler implements AccessDeniedHandlerInterface
{
    // ! handle : répond 403 en JSON quand un membre demande une page du gérant
    public function handle(Request $request, AccessDeniedException $accessDeniedException): ?Response
    {
        return new JsonResponse(['error' => 'Cette page est réservée au gérant.'], 403);
    }
}
