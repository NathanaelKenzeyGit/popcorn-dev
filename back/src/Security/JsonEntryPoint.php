<?php

namespace App\Security;

use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Security\Core\Exception\AuthenticationException;
use Symfony\Component\Security\Http\EntryPoint\AuthenticationEntryPointInterface;

// ? Appelé quand un visiteur non connecté demande une route protégée : 401 en JSON au lieu d'une page HTML
class JsonEntryPoint implements AuthenticationEntryPointInterface
{
    // ! start : répond 401 en JSON quand un visiteur non connecté demande une route protégée
    public function start(Request $request, ?AuthenticationException $authException = null): Response
    {
        return new JsonResponse(['error' => 'Connectez-vous pour continuer.'], 401);
    }
}
