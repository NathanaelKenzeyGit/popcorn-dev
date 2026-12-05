<?php

namespace App\EventListener;

use Symfony\Component\EventDispatcher\Attribute\AsEventListener;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Security\Http\Event\LogoutEvent;

// ? Pour une API, on répond 204 : c'est fait, rien à renvoyer
#[AsEventListener]
class LogoutListener
{
    // ! __invoke : à la déconnexion, répond 204 au lieu de rediriger
    public function __invoke(LogoutEvent $event): void
    {
        $event->setResponse(new Response(null, 204));
    }
}
