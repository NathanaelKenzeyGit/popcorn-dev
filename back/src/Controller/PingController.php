<?php

namespace App\Controller;

use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

final class PingController extends AbstractController
{
    // ! index : GET /api/ping, vérifie que l'API répond
    #[Route('/api/ping', name: 'app_ping', methods: ['GET'])]
    public function index(): JsonResponse
    {
        return $this->json([
            'message' => 'L\'API Symfony répond',
        ]);
    }
}
